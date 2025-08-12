import { useCallback, useEffect, useRef } from "react";

type SourceEntry = {
  source: AudioBufferSourceNode;
  gain: GainNode;
};

const CROSSFADE_SEC = 0.00; // ~30ms equal-power crossfade between chunks
const STOP_FADE_SEC = 0.03; // ~40ms stop fade to avoid ticks on stop
const CURVE_SIZE = 256;

function makeEqualPowerCurves() {
  const fadeIn = new Float32Array(CURVE_SIZE);
  const fadeOut = new Float32Array(CURVE_SIZE);
  for (let i = 0; i < CURVE_SIZE; i++) {
    const t = i / (CURVE_SIZE - 1); // 0..1
    // equal-power: fadeIn = sin(π/2 * t), fadeOut = cos(π/2 * t)
    fadeIn[i] = Math.sin((Math.PI * 0.5) * t);
    fadeOut[i] = Math.cos((Math.PI * 0.5) * t);
  }
  return { fadeIn, fadeOut };
}

export function useAudioManager(isMuted: boolean) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputNodeRef = useRef<GainNode | null>(null);
  const dcBlockerRef = useRef<BiquadFilterNode | null>(null);

  // Scheduling state
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<SourceEntry>>(new Set());

  // Queue state
  const queueRef = useRef<string[]>([]);
  const processingRef = useRef(false);

  // Precomputed equal‑power curves (reused for all envelopes)
  const fadeInCurveRef = useRef<Float32Array>();
  const fadeOutCurveRef = useRef<Float32Array>();
  if (!fadeInCurveRef.current || !fadeOutCurveRef.current) {
    const { fadeIn, fadeOut } = makeEqualPowerCurves();
    fadeInCurveRef.current = fadeIn;
    fadeOutCurveRef.current = fadeOut;
  }

  const stopAllAudio = useCallback(() => {
    const ctx = audioContextRef.current;

    // Smoothly fade out currently scheduled/playing sources to avoid clicks
    sourcesRef.current.forEach(({ source, gain }) => {
      try {
        if (ctx) {
          const now = ctx.currentTime;
          const tEnd = now + STOP_FADE_SEC;

          gain.gain.cancelScheduledValues(now);
          // Hold current, then linear ramp to 0 over STOP_FADE_SEC
          gain.gain.setValueAtTime(gain.gain.value, now);
          gain.gain.linearRampToValueAtTime(0, tEnd);

          source.stop(tEnd + 0.01);
        } else {
          source.stop();
        }
      } catch {
        // ignore
      }
      try {
        source.disconnect();
        gain.disconnect();
      } catch {
        // ignore
      }
    });
    sourcesRef.current.clear();

    // Reset scheduling baseline to "now"
    if (ctx) {
      nextStartTimeRef.current = ctx.currentTime;
    }

    // Clear queue and mark idle
    queueRef.current = [];
    processingRef.current = false;
  }, []);

  const createAudioContext = useCallback(() => {
    try {
      const audioContext = new window.AudioContext();

      // Mixing bus
      const outputNode = audioContext.createGain();

      // DC blocker to remove any DC offset that can cause clicks at edges
      const dcBlocker = audioContext.createBiquadFilter();
      dcBlocker.type = "highpass";
      dcBlocker.frequency.value = 20; // 20 Hz
      dcBlocker.Q.value = Math.SQRT1_2;

      outputNode.connect(dcBlocker);
      dcBlocker.connect(audioContext.destination);

      audioContextRef.current = audioContext;
      outputNodeRef.current = outputNode;
      dcBlockerRef.current = dcBlocker;

      nextStartTimeRef.current = audioContext.currentTime;
    } catch (error) {
      console.error("Failed to initialize audio context:", error);
    }
  }, []);

  const destroyAudioContext = useCallback(() => {
    stopAllAudio();
    try {
      outputNodeRef.current?.disconnect();
    } catch {
      // ignore
    }
    try {
      dcBlockerRef.current?.disconnect();
    } catch {
      // ignore
    }
    audioContextRef.current?.close().catch(() => {});
    audioContextRef.current = null;
    outputNodeRef.current = null;
    dcBlockerRef.current = null;
  }, [stopAllAudio]);

  // Loop-free queue pump: processes one item, schedules next via microtask
  const pumpQueue = useCallback(() => {
    if (processingRef.current) return;
    processingRef.current = true;

    const step = async () => {
      const audioContext = audioContextRef.current;
      const outputNode = outputNodeRef.current;

      if (!audioContext || !outputNode || isMuted) {
        processingRef.current = false;
        return;
      }

      const audioData = queueRef.current.shift();
      if (!audioData) {
        processingRef.current = false;
        return;
      }

      try {
        // Base64 -> ArrayBuffer
        const binary = atob(audioData);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }

        const audioBuffer = await audioContext.decodeAudioData(bytes.buffer);

        // Re-check after async decode
        const ctx = audioContextRef.current;
        const out = outputNodeRef.current;
        if (!ctx || !out || isMuted) {
          processingRef.current = false;
          return;
        }

        // Overlap-add crossfade:
        // Start slightly before previous end to crossfade
        const overlap = Math.min(CROSSFADE_SEC, audioBuffer.duration * 0.5);
        const proposedStart = nextStartTimeRef.current - overlap;
        const startTime = Math.max(ctx.currentTime, proposedStart);
        const endTime = startTime + audioBuffer.duration;

        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;

        const gain = ctx.createGain();

        // Equal-power fades for smooth, clickless edges
        const fadeInCurve = fadeInCurveRef.current!;
        const fadeOutCurve = fadeOutCurveRef.current!;
        const fadeInLen = Math.min(overlap, audioBuffer.duration * 0.5);
        const fadeOutLen = Math.min(overlap, audioBuffer.duration * 0.5);

        // Clear any previous scheduling on this node (fresh node anyway)
        const g = gain.gain;

        // Begin at 0, equal-power fade-in
        g.setValueAtTime(0, startTime);
        if (fadeInLen > 0.0005) {
          g.setValueCurveAtTime(fadeInCurve, startTime, fadeInLen);
          g.setValueAtTime(1, startTime + fadeInLen);
        } else {
          g.setValueAtTime(1, startTime);
        }

        // Hold at 1, then equal-power fade-out to 0
        if (fadeOutLen > 0.0005) {
          g.setValueAtTime(1, endTime - fadeOutLen);
          g.setValueCurveAtTime(fadeOutCurve, endTime - fadeOutLen, fadeOutLen);
          g.setValueAtTime(0, endTime);
        } else {
          g.setValueAtTime(0, endTime);
        }

        source.connect(gain);
        gain.connect(out);

        const entry: SourceEntry = { source, gain };

        source.onended = () => {
          try {
            source.disconnect();
            gain.disconnect();
          } catch {
            // ignore
          }
          sourcesRef.current.delete(entry);
        };

        source.start(startTime);

        // Update scheduling cursor to the absolute end of this buffer
        nextStartTimeRef.current = endTime;
        sourcesRef.current.add(entry);
      } catch (error) {
        console.error("Audio processing error:", error);
      } finally {
        if (
          queueRef.current.length > 0 &&
          audioContextRef.current &&
          outputNodeRef.current &&
          !isMuted
        ) {
          Promise.resolve().then(step);
        } else {
          processingRef.current = false;
        }
      }
    };

    void step();
  }, [isMuted]);

  useEffect(() => {
    if (isMuted) {
      destroyAudioContext();
    } else {
      createAudioContext();
      if (queueRef.current.length > 0) {
        pumpQueue();
      }
    }
    return () => destroyAudioContext();
  }, [isMuted, createAudioContext, destroyAudioContext, pumpQueue]);

  // Public API: enqueue audio data; the queue ensures in-order processing
  const processAudioBuffer = useCallback(
    (audioData: string) => {
      if (isMuted) return;
      queueRef.current.push(audioData);
      pumpQueue();
    },
    [isMuted, pumpQueue],
  );

  return { processAudioBuffer, stopAllAudio };
}

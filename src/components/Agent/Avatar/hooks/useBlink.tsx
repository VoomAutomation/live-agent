import { useEffect, useRef } from 'react';
import type { Group, Object3DEventMap } from 'three';

export type BlinkProps = {
  availableMorphTargets: string[];
  scene: Group<Object3DEventMap> | undefined;
  targetInfluences: Map<string, number>;
  blinkDurationInMS?: number;
  blinkIntervalInMs?: number; // Base interval; we randomize around this
  randomizeInterval?: boolean;
};

export function useBlink({
  availableMorphTargets,
  scene,
  targetInfluences,
  blinkDurationInMS = 150,
  blinkIntervalInMs = 3200,
  randomizeInterval = true,
}: BlinkProps) {
  const timeoutIds = useRef<number[]>([]);

  useEffect(() => {
    if (!scene || availableMorphTargets.length === 0) return;

    const hasLeft = availableMorphTargets.includes('eyeBlinkLeft');
    const hasRight = availableMorphTargets.includes('eyeBlinkRight');

    if (!hasLeft || !hasRight) {
      console.warn('Eye blink morphs not found in model');
      return;
    }

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timeoutIds.current.push(id);
    };

    const blink = () => {
      // Close
      targetInfluences.set('eyeBlinkLeft', 1);
      targetInfluences.set('eyeBlinkRight', 1);

      // Open after duration
      schedule(() => {
        targetInfluences.set('eyeBlinkLeft', 0);
        targetInfluences.set('eyeBlinkRight', 0);
      }, blinkDurationInMS);
    };

    const nextDelay = () => {
      if (!randomizeInterval) return blinkIntervalInMs;
      const jitter = blinkIntervalInMs * 0.3; // ±30%
      const min = Math.max(500, blinkIntervalInMs - jitter);
      const max = blinkIntervalInMs + jitter;
      return Math.random() * (max - min) + min;
    };

    const loop = () => {
      blink();
      schedule(loop, nextDelay());
    };

    // Start the loop
    schedule(loop, nextDelay());

    return () => {
      timeoutIds.current.forEach((id) => void clearTimeout(id));
      timeoutIds.current = [];
    };
  }, [
    scene,
    availableMorphTargets,
    targetInfluences,
    blinkDurationInMS,
    blinkIntervalInMs,
    randomizeInterval,
  ]);
}

import { useRef as u, useCallback as C, useEffect as N } from "react";
const Q = 0, G = 0.03, g = 256;
function L() {
  const r = new Float32Array(g), o = new Float32Array(g);
  for (let n = 0; n < g; n++) {
    const l = n / (g - 1);
    r[n] = Math.sin(Math.PI * 0.5 * l), o[n] = Math.cos(Math.PI * 0.5 * l);
  }
  return { fadeIn: r, fadeOut: o };
}
function Z(r) {
  const o = u(null), n = u(null), l = u(null), y = u(0), R = u(/* @__PURE__ */ new Set()), m = u([]), i = u(!1), w = u(), E = u();
  if (!w.current || !E.current) {
    const { fadeIn: e, fadeOut: c } = L();
    w.current = e, E.current = c;
  }
  const I = C(() => {
    const e = o.current;
    R.current.forEach(({ source: c, gain: t }) => {
      try {
        if (e) {
          const f = e.currentTime, a = f + G;
          t.gain.cancelScheduledValues(f), t.gain.setValueAtTime(t.gain.value, f), t.gain.linearRampToValueAtTime(0, a), c.stop(a + 0.01);
        } else
          c.stop();
      } catch {
      }
      try {
        c.disconnect(), t.disconnect();
      } catch {
      }
    }), R.current.clear(), e && (y.current = e.currentTime), m.current = [], i.current = !1;
  }, []), F = C(() => {
    try {
      const e = new window.AudioContext(), c = e.createGain(), t = e.createBiquadFilter();
      t.type = "highpass", t.frequency.value = 20, t.Q.value = Math.SQRT1_2, c.connect(t), t.connect(e.destination), o.current = e, n.current = c, l.current = t, y.current = e.currentTime;
    } catch (e) {
      console.error("Failed to initialize audio context:", e);
    }
  }, []), B = C(() => {
    I();
    try {
      n.current?.disconnect();
    } catch {
    }
    try {
      l.current?.disconnect();
    } catch {
    }
    o.current?.close().catch(() => {
    }), o.current = null, n.current = null, l.current = null;
  }, [I]), v = C(() => {
    if (i.current) return;
    i.current = !0;
    const e = async () => {
      const c = o.current, t = n.current;
      if (!c || !t || r) {
        i.current = !1;
        return;
      }
      const f = m.current.shift();
      if (!f) {
        i.current = !1;
        return;
      }
      try {
        const a = atob(f), P = new Uint8Array(a.length);
        for (let V = 0; V < a.length; V++)
          P[V] = a.charCodeAt(V);
        const A = await c.decodeAudioData(P.buffer), x = o.current, _ = n.current;
        if (!x || !_ || r) {
          i.current = !1;
          return;
        }
        const O = Math.min(Q, A.duration * 0.5), q = y.current - O, d = Math.max(x.currentTime, q), p = d + A.duration, h = x.createBufferSource();
        h.buffer = A;
        const T = x.createGain(), D = w.current, M = E.current, b = Math.min(O, A.duration * 0.5), S = Math.min(O, A.duration * 0.5), s = T.gain;
        s.setValueAtTime(0, d), b > 5e-4 ? (s.setValueCurveAtTime(D, d, b), s.setValueAtTime(1, d + b)) : s.setValueAtTime(1, d), S > 5e-4 && (s.setValueAtTime(1, p - S), s.setValueCurveAtTime(M, p - S, S)), s.setValueAtTime(0, p), h.connect(T), T.connect(_);
        const k = { source: h, gain: T };
        h.onended = () => {
          try {
            h.disconnect(), T.disconnect();
          } catch {
          }
          R.current.delete(k);
        }, h.start(d), y.current = p, R.current.add(k);
      } catch (a) {
        console.error("Audio processing error:", a);
      } finally {
        m.current.length > 0 && o.current && n.current && !r ? Promise.resolve().then(e) : i.current = !1;
      }
    };
    e();
  }, [r]);
  return N(() => (r ? B() : (F(), m.current.length > 0 && v()), () => B()), [r, F, B, v]), { processAudioBuffer: C(
    (e) => {
      r || (m.current.push(e), v());
    },
    [r, v]
  ), stopAllAudio: I };
}
export {
  Z as useAudioManager
};

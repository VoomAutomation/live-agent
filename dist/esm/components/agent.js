import { j as E } from "../_virtual/jsx-runtime.js";
import { d as l } from "../_virtual/index.js";
import { useState as S, useEffect as I } from "react";
import { useLiveChatContext as y } from "../context/LiveChatContext.js";
import { usePersistedState as T } from "../hooks/usePersistedState.js";
import { float32ToInt16PCM as x } from "../utils/audio.js";
function B({
  children: f,
  className: d,
  defaultMode: p = "audio"
}) {
  const {
    isConnected: t,
    sendMessage: u,
    audioEnd: c,
    stopAllAudio: g
  } = y(), [n, m] = T("live-chat-agent-mode", p), [o, s] = S("off"), a = l.useMicVAD({
    onSpeechEnd: (e) => {
      if (!(!t || n !== "audio"))
        try {
          const r = x(e);
          if (!(r.buffer instanceof ArrayBuffer))
            throw new Error("Invalid PCM buffer");
          const C = l.utils.arrayBufferToBase64(r.buffer);
          u(null, C), c();
        } catch (r) {
          console.error("[SPEECH]: Error processing audio", r);
        } finally {
          s("idle");
        }
    },
    onVADMisfire: () => {
      console.log("[SPEECH]: VAD misfire detected"), o !== "off" && s("idle");
    },
    onSpeechRealStart: () => {
      console.log("[SPEECH]: Real speech start detected"), g(), c(), o !== "off" && s("speaking");
    },
    startOnLoad: !1
  }), M = async () => {
    try {
      console.log("[MIC]: Starting microphone..."), a.start(), s("idle"), console.log("[MIC]: Microphone started successfully");
    } catch (e) {
      console.error("[MIC]: Failed to start microphone", e), s("off");
    }
  }, i = () => {
    try {
      console.log("[MIC]: Stopping microphone..."), a.pause(), s("off"), console.log("[MIC]: Microphone stopped successfully");
    } catch (e) {
      console.error("[MIC]: Failed to stop microphone", e);
    }
  };
  I(() => {
    !t && o !== "off" && (console.log("[EFFECT]: Disconnected - stopping mic"), i()), n !== "audio" && o !== "off" && (console.log("[EFFECT]: Mode changed to text - stopping mic"), i());
  }, [t, n]);
  const h = {
    // UI state only
    isConnected: t,
    mode: n,
    micState: o,
    // Actions
    handleToggleMode: () => {
      m((e) => e === "audio" ? "text" : "audio");
    },
    handleToggleMic: () => {
      if (console.log("[MIC]: Toggle initiated", {
        currentState: o,
        isConnected: t,
        mode: n
      }), !t) {
        console.warn("[MIC]: Cannot toggle - not connected to server");
        return;
      }
      if (n !== "audio") {
        console.warn("[MIC]: Cannot toggle - not in audio mode");
        return;
      }
      o === "off" ? M() : i();
    }
  };
  return /* @__PURE__ */ E.jsx("div", { className: d, children: f(h) });
}
export {
  B as LiveChatAgent
};

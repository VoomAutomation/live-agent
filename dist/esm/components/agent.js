import { j as S } from "../_virtual/jsx-runtime.js";
import { useState as C, useEffect as v } from "react";
import { d as l } from "../_virtual/index.js";
import { useLiveChatContext as y } from "../context/LiveChatContext.js";
import { usePersistedState as A } from "../hooks/usePersistedState.js";
import { float32ToInt16PCM as T } from "../utils/audio.js";
function L({
  children: d,
  className: u,
  defaultMode: m = "audio"
}) {
  const {
    isConnected: i,
    sendMessage: g,
    audioEnd: f,
    stopAllAudio: p
  } = y(), [r, h] = A("live-chat-agent-mode", m), [o, t] = C("off"), n = l.useMicVAD({
    onSpeechEnd: (e) => {
      if (!(!i || r !== "audio"))
        try {
          const s = T(e);
          if (!(s.buffer instanceof ArrayBuffer))
            throw new Error("Invalid PCM buffer");
          const E = l.utils.arrayBufferToBase64(s.buffer);
          g(null, E), f();
        } catch (s) {
          console.error("[SPEECH]: error processing audio", s);
        } finally {
          t("idle");
        }
    },
    onVADMisfire: () => {
      console.log("[SPEECH]: misfire"), o !== "off" && t("idle");
    },
    onSpeechRealStart: () => {
      console.log("[SPEECH]: real start"), p(), f(), o !== "off" && t("speaking");
    },
    startOnLoad: !1
  }), c = async () => {
    try {
      n.start(), t("idle");
    } catch (e) {
      console.error("Failed to start VAD/mic", e), t("off");
    }
  }, a = () => {
    try {
      n.pause();
    } catch (e) {
      console.error("Failed to stop VAD/mic", e);
    } finally {
      t("off");
    }
  };
  v(() => {
    if (!i) {
      o !== "off" && a();
      return;
    }
    r === "audio" ? o === "off" && c() : o !== "off" && a();
  }, [i, r, o]);
  const M = {
    // UI state only
    isConnected: i,
    mode: r,
    micState: o,
    // Actions
    handleToggleMode: () => {
      h((e) => e === "audio" ? "text" : "audio");
    },
    handleToggleMic: () => {
      i && r === "audio" && (o === "off" ? c() : a());
    }
  };
  return /* @__PURE__ */ S.jsx("div", { className: u, children: d(M) });
}
export {
  L as LiveChatAgent
};

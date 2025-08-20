import { j as S } from "../_virtual/jsx-runtime.js";
import { useState as C, useEffect as y } from "react";
import { d as f } from "../_virtual/index.js";
import { useLiveChatContext as A } from "../context/LiveChatContext.js";
import { usePersistedState as T } from "../hooks/usePersistedState.js";
import { float32ToInt16PCM as v } from "../utils/audio.js";
function L({
  children: l,
  className: d,
  defaultMode: u = "audio"
}) {
  const {
    isConnected: r,
    sendMessage: m,
    audioEnd: a,
    stopAllAudio: g
  } = A(), [i, p] = T("live-chat-agent-mode", u), [e, t] = C("off"), n = f.useMicVAD({
    onSpeechEnd: (o) => {
      if (!(!r || i !== "audio"))
        try {
          const s = v(o);
          if (!(s.buffer instanceof ArrayBuffer))
            throw new Error("Invalid PCM buffer");
          const E = f.utils.arrayBufferToBase64(s.buffer);
          m(null, E), a();
        } catch (s) {
          console.error("[SPEECH]: error processing audio", s);
        } finally {
          t("idle");
        }
    },
    onVADMisfire: () => {
      console.log("[SPEECH]: misfire"), e !== "off" && t("idle");
    },
    onSpeechRealStart: () => {
      console.log("[SPEECH]: real start"), g(), a(), e !== "off" && t("speaking");
    },
    startOnLoad: !1
  }), h = async () => {
    try {
      n.start(), t("idle");
    } catch (o) {
      console.error("Failed to start VAD/mic", o), t("off");
    }
  }, c = () => {
    try {
      n.pause();
    } catch (o) {
      console.error("Failed to stop VAD/mic", o);
    } finally {
      t("off");
    }
  };
  y(() => {
    if (!r) {
      e !== "off" && c();
      return;
    }
  }, [r, i, e]);
  const M = {
    // UI state only
    isConnected: r,
    mode: i,
    micState: e,
    // Actions
    handleToggleMode: () => {
      p((o) => o === "audio" ? "text" : "audio");
    },
    handleToggleMic: () => {
      r && i === "audio" && (e === "off" ? h() : c());
    }
  };
  return /* @__PURE__ */ S.jsx("div", { className: d, children: l(M) });
}
export {
  L as LiveChatAgent
};

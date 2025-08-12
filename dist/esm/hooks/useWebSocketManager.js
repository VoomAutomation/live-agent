import { useState as O, useRef as S, useCallback as l } from "react";
function h(b, o, r) {
  const [y, a] = O(!1), c = S(null), s = S(void 0), { wsUrl: d, autoReconnect: i, reconnectDelay: u, actionCallbacks: f } = b, p = l(
    (t) => {
      try {
        const e = JSON.parse(t.data);
        switch (e.type) {
          case "connected":
            console.log("Server acknowledged connection");
            break;
          case "interruption":
            console.log("Server interruption:", e.data), r.stopAllAudio(), o.markLastMessageInterrupted();
            break;
          case "input_transcription-delta":
            o.appendToLastMessage(e.data, "user");
            break;
          case "text-delta":
          case "output_transcription-delta":
            o.appendToLastMessage(e.data, "assistant");
            break;
          case "tool_call_response": {
            f?.[e.data.action]?.(e.data.action_data);
            break;
          }
          case "audio-delta":
            r.processAudioBuffer(e.data);
            break;
          default:
            console.warn("Unknown message type:", e);
        }
      } catch (e) {
        console.error("Error parsing WebSocket message:", e);
      }
    },
    [r, o, f]
  ), k = l(
    (t) => {
      if (c.current?.readyState !== WebSocket.OPEN)
        try {
          const e = new WebSocket(d);
          c.current = e, e.onopen = () => {
            console.log("WebSocket connected"), a(!0), s.current && (clearTimeout(s.current), s.current = void 0), e.send(JSON.stringify({ type: "config", data: { ...t } }));
          }, e.onclose = (n) => {
            console.log("WebSocket disconnected:", n.code, n.reason), a(!1), r.stopAllAudio(), i && !n.wasClean && (s.current = setTimeout(() => {
              console.log("Attempting to reconnect..."), k();
            }, u));
          }, e.onerror = (n) => {
            console.error("WebSocket error:", n);
          }, e.onmessage = p;
        } catch (e) {
          console.error("Failed to create WebSocket connection:", e);
        }
    },
    [d, i, u, r, p]
  ), w = l(() => {
    s.current && (clearTimeout(s.current), s.current = void 0), c.current && (c.current.close(1e3, "User initiated disconnect"), c.current = null), a(!1), r.stopAllAudio(), o.clearMessages();
  }, [r, o]), A = l(
    (t, e) => {
      const n = c.current;
      if (n?.readyState !== WebSocket.OPEN)
        return console.warn("WebSocket is not connected"), !1;
      try {
        return t ? o.addMessage({ role: "user", content: t }) : e && o.addMessage({ role: "user", content: "" }), n.send(JSON.stringify({ text: t, audio: e })), !0;
      } catch (N) {
        return console.error("Failed to send message:", N), !1;
      }
    },
    [o]
  ), W = l(() => {
    const t = c.current;
    if (t?.readyState === WebSocket.OPEN)
      try {
        return t.send(JSON.stringify({ audio_stream_end: !0 })), r.stopAllAudio(), !0;
      } catch (e) {
        return console.error("Failed to send audio end:", e), !1;
      }
    return !1;
  }, [r]);
  return {
    isConnected: y,
    connect: k,
    disconnect: w,
    sendMessage: A,
    sendAudioEnd: W
  };
}
export {
  h as useWebSocketManager
};

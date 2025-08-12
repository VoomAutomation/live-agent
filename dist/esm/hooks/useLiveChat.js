import { useState as d } from "react";
import { useMessageManager as c } from "./useMessageManager.js";
import { useAudioManager as r } from "./useAudioManager.js";
import { useWebSocketManager as g } from "./useWebSocketManager.js";
function l(o) {
  const [a, t] = d(!1), e = c(), n = r(a), s = g(o, e, n);
  return {
    // State
    messages: e.messages,
    isConnected: s.isConnected,
    isMuted: a,
    // Methods
    setIsMuted: t,
    connect: s.connect,
    disconnect: s.disconnect,
    sendMessage: s.sendMessage,
    audioEnd: s.sendAudioEnd,
    stopAllAudio: n.stopAllAudio,
    setMessages: e.setMessages,
    addMessage: e.addMessage,
    clearMessages: e.clearMessages
  };
}
export {
  l as useLiveChat
};

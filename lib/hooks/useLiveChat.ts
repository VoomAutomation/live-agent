import { useState } from "react";
import type { LiveChatConfig } from "../types";
import { useMessageManager } from "./useMessageManager";
import { useAudioManager } from "./useAudioManager";
import { useWebSocketManager } from "./useWebSocketManager";

export function useLiveChat(config: LiveChatConfig) {
  const [isMuted, setIsMuted] = useState(false);

  const messageManager = useMessageManager();
  const audioManager = useAudioManager(isMuted);
  const webSocketManager = useWebSocketManager(config, messageManager, audioManager);

  return {
    // State
    messages: messageManager.messages,
    isConnected: webSocketManager.isConnected,
    isMuted,

    // Methods
    setIsMuted,
    connect: webSocketManager.connect,
    disconnect: webSocketManager.disconnect,
    sendMessage: webSocketManager.sendMessage,
    audioEnd: webSocketManager.sendAudioEnd,
    stopAllAudio: audioManager.stopAllAudio,
    setMessages: messageManager.setMessages,
    addMessage: messageManager.addMessage,
    clearMessages: messageManager.clearMessages,
  };
}

import { useCallback, useRef, useState } from "react";
import type {
  LiveChatConfig,
  WebSocketMessage,
  ConnectOptions,
  MessageManagerMethods,
  AudioManagerMethods
} from "../types";

export function useWebSocketManager(
  config: LiveChatConfig,
  messageManager: MessageManagerMethods,
  audioManager: AudioManagerMethods,
) {
  const [isConnected, setIsConnected] = useState(false);
  const webSocketRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout>(undefined);

  const { wsUrl, autoReconnect, reconnectDelay, actionCallbacks } = config;

  const handleMessage = useCallback(
    (event: MessageEvent) => {
      try {
        const msg: WebSocketMessage = JSON.parse(event.data);

        switch (msg.type) {
          case "connected":
            console.log("Server acknowledged connection");
            break;

          case "interruption":
            console.log("Server interruption:", msg.data);
            audioManager.stopAllAudio();
            messageManager.markLastMessageInterrupted();
            break;

          case "input_transcription-delta":
            messageManager.appendToLastMessage(msg.data, "user");
            break;

          case "text-delta":
          case "output_transcription-delta":
            messageManager.appendToLastMessage(msg.data, "assistant");
            break;

          case "tool_call_response": {
            actionCallbacks?.[msg.data.action]?.(msg.data.action_data);
            break;
          }

          case "audio-delta":
            audioManager.processAudioBuffer(msg.data);
            break;

          default:
            console.warn("Unknown message type:", msg);
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    },
    [audioManager, messageManager, actionCallbacks],
  );

  const connect = useCallback(
    (options?: ConnectOptions) => {
      if (webSocketRef.current?.readyState === WebSocket.OPEN) return;

      try {
        const ws = new WebSocket(wsUrl);
        webSocketRef.current = ws;

        ws.onopen = () => {
          console.log("WebSocket connected");
          setIsConnected(true);
          if (reconnectTimeoutRef.current) {
            clearTimeout(reconnectTimeoutRef.current);
            reconnectTimeoutRef.current = undefined;
          }
          ws.send(JSON.stringify({ type: "config", data: { ...options } }));
        };

        ws.onclose = (event) => {
          console.log("WebSocket disconnected:", event.code, event.reason);
          setIsConnected(false);
          audioManager.stopAllAudio();

          if (autoReconnect && !event.wasClean) {
            reconnectTimeoutRef.current = setTimeout(() => {
              console.log("Attempting to reconnect...");
              connect();
            }, reconnectDelay);
          }
        };

        ws.onerror = (error) => {
          console.error("WebSocket error:", error);
        };

        ws.onmessage = handleMessage;
      } catch (error) {
        console.error("Failed to create WebSocket connection:", error);
      }
    },
    [wsUrl, autoReconnect, reconnectDelay, audioManager, handleMessage],
  );

  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = undefined;
    }

    if (webSocketRef.current) {
      webSocketRef.current.close(1000, "User initiated disconnect");
      webSocketRef.current = null;
    }

    setIsConnected(false);
    audioManager.stopAllAudio();
    messageManager.clearMessages();
  }, [audioManager, messageManager]);

  const sendMessage = useCallback(
    (text: string | null, audio: string | null) => {
      const ws = webSocketRef.current;
      if (ws?.readyState !== WebSocket.OPEN) {
        console.warn("WebSocket is not connected");
        return false;
      }

      try {
        if (text) {
          messageManager.addMessage({ role: "user", content: text });
        } else if (audio) {
          messageManager.addMessage({ role: "user", content: "" }); // this will be replace by the transcript
        }

        ws.send(JSON.stringify({ text, audio }));
        return true;
      } catch (error) {
        console.error("Failed to send message:", error);
        return false;
      }
    },
    [messageManager],
  );

  const sendAudioEnd = useCallback(() => {
    const ws = webSocketRef.current;
    if (ws?.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify({ audio_stream_end: true }));
        audioManager.stopAllAudio();
        return true;
      } catch (error) {
        console.error("Failed to send audio end:", error);
        return false;
      }
    }
    return false;
  }, [audioManager]);

  return {
    isConnected,
    connect,
    disconnect,
    sendMessage,
    sendAudioEnd,
  };
};

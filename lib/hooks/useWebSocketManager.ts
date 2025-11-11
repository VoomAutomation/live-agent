import { useCallback, useRef, useState } from "react";
import type {
	AudioManagerMethods,
	ConnectOptions,
	LiveChatConfig,
	MessageManagerMethods,
	WebSocketMessage,
} from "../types";

export function useWebSocketManager(
	config: LiveChatConfig,
	messageManager: MessageManagerMethods,
	audioManager: AudioManagerMethods,
) {
	const [isConnected, setIsConnected] = useState(false);
	const webSocketRef = useRef<WebSocket | null>(null);

	const { baseUrl, projectId, actionCallbacks } = config;

	const url = new URL(baseUrl);
	const wsProtocol = url.protocol === "https:" ? "wss:" : "ws:";
	const wsUrl = `${wsProtocol}//${url.host}/${projectId}`;

	const handleMessage = useCallback(
		(event: MessageEvent) => {
			try {
				const msg: WebSocketMessage = JSON.parse(event.data);

				switch (msg.type) {
					case "connected":
						console.log("Server acknowledged connection");
						break;

					case "input_transcription-delta":
						messageManager.appendToLastMessage(msg.data, "user");
						break;

					case "text-delta":
					case "output_transcription-delta":
						messageManager.appendToLastMessage(msg.data, "assistant");
						break;

          case "viseme-delta":
            window.dispatchEvent(new CustomEvent("agent:viseme", { detail: msg.data }));
            break;

          case "end-turn":
            messageManager.endTurn();
            break;

					case "action": {
						actionCallbacks?.[msg.data.action]?.action?.(msg.data.action_data);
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
          console.log(
            {
            type: "config", data: {
              ...options,
              tablesId: config.tablesId,
              actionCallbacks: Object.fromEntries(
                Object.entries(config.actionCallbacks ?? {}).map(([actionName, action]) => [
                  actionName,
                  {
                    description: action!.description,
                    data_type: action!.data_type
                  }
                ])
              )
            }
          }
          )
          ws.send(JSON.stringify({
            type: "config", data: {
              ...options,
              tablesId: config.tablesId,
              actionCallbacks: Object.fromEntries(
                Object.entries(config.actionCallbacks ?? {}).map(([actionName, action]) => [
                  actionName,
                  {
                    description: action!.description,
                    data_type: action!.data_type
                  }
                ])
              )
            }
          }));
				};

				ws.onclose = (event) => {
					console.log("WebSocket disconnected:", event.code, event.reason);
					setIsConnected(false);
					audioManager.stopAllAudio();
				};

				ws.onerror = (error) => {
					console.error("WebSocket error:", error);
				};

				ws.onmessage = handleMessage;
			} catch (error) {
				console.error("Failed to create WebSocket connection:", error);
			}
		},
		[wsUrl, audioManager, handleMessage, config.tablesId, config.actionCallbacks],
	);

	const disconnect = useCallback(() => {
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

				ws.send(JSON.stringify({ type: "content", data: { text, audio } }));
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
				ws.send(
					JSON.stringify({ type: "content", data: { audio_stream_end: true } }),
				);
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
}

import { useMicVAD, utils } from "@ricky0123/vad-react";
import { useEffect, useState } from "react";
import { useLiveChatContext } from "../context";
import { usePersistedState } from "../hooks/usePersistedState";
import type { ChatMode, MicState } from "../types";
import { float32ToInt16PCM } from "../utils/audio";

export interface LiveChatAgentRenderProps {
  // UI state only
  isConnected: boolean;
  mode: ChatMode;
  micState: MicState;

  // Actions
  handleToggleMode: () => void;
  handleToggleMic: () => void;
}

export interface LiveChatAgentProps {
  defaultExpanded?: boolean;
  defaultMode?: ChatMode;
  children: (props: LiveChatAgentRenderProps) => React.ReactNode;
  className?: string;
}

export function LiveChatAgent({
  children,
  className,
  defaultMode = "audio",
}: LiveChatAgentProps) {
  const {
    isConnected,
    sendMessage,
    audioEnd,
    stopAllAudio,
  } = useLiveChatContext();

  // UI state
  const [mode, setMode] = usePersistedState<ChatMode>("live-chat-agent-mode", defaultMode);

  // Mic state management
  const [micState, setMicState] = useState<MicState>("off");

  // VAD setup for voice activity detection
  const vad = useMicVAD({
    onSpeechEnd: (audio) => {
      if (!isConnected || mode !== "audio") return;
      try {
        const pcm = float32ToInt16PCM(audio);
        if (!(pcm.buffer instanceof ArrayBuffer)) {
          throw new Error("Invalid PCM buffer");
        }
        const base64 = utils.arrayBufferToBase64(pcm.buffer);
        sendMessage(null, base64);
        audioEnd();
      } catch (e) {
        console.error("[SPEECH]: Error processing audio", e);
      } finally {
        setMicState("idle");
      }
    },
    onVADMisfire: () => {
      console.log("[SPEECH]: VAD misfire detected");
      if (micState !== "off") setMicState("idle");
    },
    onSpeechRealStart: () => {
      console.log("[SPEECH]: Real speech start detected");
      stopAllAudio();
      audioEnd();
      if (micState !== "off") setMicState("speaking");
    },
    startOnLoad: false,
  });

  // Mic control functions
  const startMic = async () => {
    try {
      console.log("[MIC]: Starting microphone...");
      vad.start();
      setMicState("idle");
      console.log("[MIC]: Microphone started successfully");
    } catch (e) {
      console.error("[MIC]: Failed to start microphone", e);
      setMicState("off");
    }
  };

  const stopMic = () => {
    try {
      console.log("[MIC]: Stopping microphone...");
      vad.pause();
      setMicState("off");
      console.log("[MIC]: Microphone stopped successfully");
    } catch (e) {
      console.error("[MIC]: Failed to stop microphone", e);
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: ignore
  // useEffect(() => {
  //   if (!isConnected && micState !== "off") {
  //     console.log("[EFFECT]: Disconnected - stopping mic");
  //     stopMic();
  //   }
  //   
  //   if (mode !== "audio" && micState !== "off") {
  //     console.log("[EFFECT]: Mode changed to text - stopping mic");
  //     stopMic();
  //   }
  // }, [isConnected, mode]);

  const handleToggleMode = () => {
    setMode((prev) => (prev === "audio" ? "text" : "audio"));
  };

  const handleToggleMic = () => {
    console.log("[MIC]: Toggle initiated", {
      currentState: micState,
      isConnected,
      mode,
    });

    if (!isConnected) {
      console.warn("[MIC]: Cannot toggle - not connected to server");
      return;
    }

    if (mode !== "audio") {
      console.warn("[MIC]: Cannot toggle - not in audio mode");
      return;
    }

    if (micState === "off") {
      startMic();
    } else {
      stopMic();
    }
  };

  const chatProps: LiveChatAgentRenderProps = {
    // UI state only
    isConnected,
    mode,
    micState,

    // Actions
    handleToggleMode,
    handleToggleMic,
  };

  return <div className={className}>{children(chatProps)}</div>;
}

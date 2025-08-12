import { useState, useEffect } from "react";
import { useMicVAD, utils } from "@ricky0123/vad-react";
import { useLiveChatContext } from "../context";
import { usePersistedState } from "../hooks/usePersistedState";
import { float32ToInt16PCM } from "../utils/audio";

import type { MicState, ChatMode } from "../types";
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
        console.error("[SPEECH]: error processing audio", e);
      } finally {
        setMicState("idle");
      }
    },
    onVADMisfire: () => {
      console.log("[SPEECH]: misfire");
      if (micState !== "off") setMicState("idle");
    },
    onSpeechRealStart: () => {
      console.log("[SPEECH]: real start");
      stopAllAudio();
      audioEnd();
      if (micState !== "off") setMicState("speaking");
    },
    startOnLoad: false,
  });

  // Mic control functions
  const startMic = async () => {
    try {
      vad.start();
      setMicState("idle");
    } catch (e) {
      console.error("Failed to start VAD/mic", e);
      setMicState("off");
    }
  };

  const stopMic = () => {
    try {
      vad.pause();
    } catch (e) {
      console.error("Failed to stop VAD/mic", e);
    } finally {
      setMicState("off");
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: ignore
  useEffect(() => {
    if (!isConnected) {
      if (micState !== "off") stopMic();
      return;
    }
    if (mode === "audio") {
      if (micState === "off") {
        void startMic();
      }
    } else {
      if (micState !== "off") stopMic();
    }
  }, [isConnected, mode, micState]);


  const handleToggleMode = () => {
    setMode((prev) => (prev === "audio" ? "text" : "audio"));
  };

  const handleToggleMic = () => {
    const canToggleMic = isConnected && mode === "audio";
    if (!canToggleMic) return;
    if (micState === "off") {
      void startMic();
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

  return (
    <div className={className}>
      {children(chatProps)}
    </div>
  );
}

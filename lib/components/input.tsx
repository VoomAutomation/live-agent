import { useState } from "react";
import { useLiveChatContext } from "../context";
import type { ChatMode, MicState } from "../types";

export interface ChatInputRenderProps {
  input: string;
  setInput: (value: string) => void;
  onSend: (e?: React.FormEvent) => void;
  isConnected: boolean;
  mode: ChatMode;
  micState: MicState;
  canToggleMic: boolean;
  onToggleMic: () => void;
  onToggleMode: () => void;
}

export interface ChatInputProps {
  mode: ChatMode
  micState: MicState;
  onToggleMic: () => void;
  onToggleMode: () => void;
  children?: (props: ChatInputRenderProps) => React.ReactNode;
  className?: string;
}

export function ChatInput({
  mode,
  micState,
  onToggleMic,
  onToggleMode,
  children,
  className,
}: ChatInputProps) {
  const { isConnected, sendMessage, stopAllAudio } = useLiveChatContext();
  const [input, setInput] = useState("");

  const onSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || !isConnected) return;
    if (mode === "text") {
      stopAllAudio();
      sendMessage(input, null);
      setInput("");
    }
  };

  const props: ChatInputRenderProps = {
    input,
    setInput,
    onSend,
    isConnected,
    mode,
    micState,
    canToggleMic: isConnected && mode === "audio",
    onToggleMic,
    onToggleMode,
  };

  return (
    <div className={className}>
      {children ? children(props) : (
        <DefaultInput {...props} />
      )}
    </div>
  );
}

function DefaultInput({
  input,
  setInput,
  onSend,
  isConnected,
  mode,
  onToggleMode,
  micState,
  canToggleMic,
  onToggleMic,
}: ChatInputRenderProps) {
  return (
    <form onSubmit={onSend} style={{ padding: '16px', borderTop: '1px solid #eee' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <button type="button" onClick={onToggleMode}>
          {mode === 'audio' ? '🎤' : '💬'}
        </button>

        {mode === 'text' ? (
          <>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              disabled={!isConnected}
              style={{ flex: 1, padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <button type="submit" disabled={!input.trim() || !isConnected}>
              Send
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onToggleMic}
            disabled={!canToggleMic}
            style={{
              flex: 1,
              padding: '8px',
              backgroundColor: micState === 'speaking' ? '#ff4444' : micState === 'idle' ? '#44ff44' : '#cccccc',
              border: 'none',
              borderRadius: '4px',
            }}
          >
            {micState === 'off' && 'Start Mic'}
            {micState === 'idle' && 'Listening...'}
            {micState === 'speaking' && 'Speaking...'}
          </button>
        )}
      </div>
    </form>
  );
}

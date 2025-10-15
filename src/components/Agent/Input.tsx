import { Agent } from "@live-agent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export type AgentInputProps = Parameters<typeof Agent.Input>[0];

export function AgentInput({
  mode,
  onToggleMode,
  micState,
  onToggleMic,
}: AgentInputProps) {
  return <Agent.Input
    mode={mode}
    onToggleMode={onToggleMode}
    micState={micState}
    onToggleMic={onToggleMic}
    className="card-footer flex-shrink-0 border-t border-base-200 bg-base-100 p-4"
  >
    {({
      input,
      setInput,
      onSend,
      isConnected: inputIsConnected,
      mode: inputMode,
      micState: inputMicState,
      canToggleMic,
      onToggleMic: inputToggleMic,
      onToggleMode: inputToggleMode,
    }) => (
      <div className="space-y-3">
        {/* Top row: mode switch + mic controls */}
        <div className="flex items-center justify-between gap-2">
          <Button
            type="button"
            variant={inputMode === "audio" ? "default" : "outline"}
            size="sm"
            onClick={inputToggleMode}
            title="Toggle Text/Audio Mode"
            data-no-drag
            aria-pressed={inputMode === "audio"}
          >
            {inputMode === "audio"
              ? "Audio Mode"
              : "Text Mode"}
          </Button>

          {inputIsConnected && (
            <div className="flex items-center gap-2">
              <Badge
                variant={
                  inputMicState === "speaking"
                    ? "secondary"
                    : inputMicState === "idle"
                      ? "default"
                      : inputMicState === "listening"
                        ? "outline"
                        : "destructive"
                }
                className="text-xs"
                title={`Mic Status: ${inputMicState === "speaking"
                  ? "Speaking"
                  : inputMicState === "idle"
                    ? "Idle"
                    : inputMicState === "listening"
                      ? "Listening"
                      : "Mic Off"
                  }`}
              >
                {inputMicState === "speaking"
                  ? "Speaking"
                  : inputMicState === "idle"
                    ? "Idle"
                    : inputMicState === "listening"
                      ? "Listening"
                      : "Mic Off"}
              </Badge>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={inputToggleMic}
                disabled={!canToggleMic}
                className={inputMicState === "off" ? "text-destructive hover:text-destructive" : ""}
                title={
                  inputMicState === "off"
                    ? "Start Mic"
                    : "Stop Mic"
                }
                data-no-drag
              >
                {inputMicState === "off"
                  ? "Start Mic"
                  : "Stop Mic"}
              </Button>
            </div>
          )}
        </div>

        {/* Bottom row: input or instruction */}
        {inputMode === "audio" ? (
          <div className="text-sm text-base-content/60">
            {inputIsConnected
              ? "Audio mode active. Use the mic controls above to speak."
              : "Connect to start audio chat."}
          </div>
        ) : (
          <form
            onSubmit={onSend}
            className="flex items-center gap-2"
          >
            <Input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                inputIsConnected
                  ? "Type a message..."
                  : "Connect to start"
              }
              disabled={!inputIsConnected}
              className="flex-1"
              data-no-drag
            />
            <Button
              type="submit"
              disabled={!inputIsConnected || !input.trim()}
              data-no-drag
              aria-label="Send message"
            >
              <svg
                className="h-4 w-4"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <title>Send</title>
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </Button>
          </form>
        )}
      </div>
    )}
  </Agent.Input>
}

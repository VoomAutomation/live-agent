import { Agent } from "@live-agent";
import { useEffect, useState } from "react";
import { CloseAgentBtn } from "@/components/Agent/CloseAgentBtn";
import type { Persona } from "@live-agent/types";
import { AgentHeader } from "@/components/Agent/Header";
import { AgentConnectBtn } from "@/components/Agent/ConnectBtn";
import { AgentMessages } from "@/components/Agent/Messages";
import { AgentInput } from "@/components/Agent/Input";
import { Avatar } from "./Agent/Avatar";

export function AvatarExample() {
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>();

  useEffect(() => {
    const closeHandler = (_: Event) => {
      setSelectedPersona(null);
    };
    window.addEventListener("agent:close", closeHandler as EventListener);

    return () => {
      window.removeEventListener("agent:close", closeHandler as EventListener);
    };
  }, []);

  return (
    <Agent
      className="card flex h-full min-h-0 w-full flex-col overflow-hidden"
      defaultMode="audio"
    >
      {({ isConnected, mode, micState, handleToggleMode, handleToggleMic }) => (
        <div className="flex h-full min-h-0 flex-col">
          {/* Optional top/hero area for Avatar with fixed height */}
          <div className="shrink-0">
            <div className="h-[200px] overflow-hidden">
              <Avatar />
            </div>
          </div>

          {/* Header: fixed height, no shrink */}
          <div className="card-header bg-white flex shrink-0 select-none items-center justify-between border-b border-base-200 bg-base-100 p-4">
            <AgentHeader selectedPersona={selectedPersona} />
            <CloseAgentBtn />
          </div>

          {/* Content: fills remaining space, allow children to shrink */}
          <div className="flex-1 min-h-0 bg-white">
            {!isConnected ? (
              // Center connect UI; no extra scroll container needed
              <div className="flex h-full items-center justify-center p-4">
                <AgentConnectBtn
                  selectedPersona={selectedPersona}
                  setSelectedPersona={setSelectedPersona}
                />
              </div>
            ) : (
              // Chat column: one scroll area for messages
              <div className="flex h-full min-h-0 flex-col">
                <div className="flex-1 min-h-0 overflow-auto">
                  <AgentMessages />
                </div>

                {/* Footer/input: fixed, no shrink */}
                <div className="shrink-0">
                  <AgentInput
                    mode={mode}
                    onToggleMode={handleToggleMode}
                    micState={micState}
                    onToggleMic={handleToggleMic}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Agent>);
}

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
    <Agent className="card flex size-full min-h-0 flex-col overflow-hidden" defaultMode="audio">
      {({ isConnected, mode, micState, handleToggleMode, handleToggleMic }) => (
        <div className="flex size-full min-h-0 flex-col">
          {/* Header: fixed height, doesn’t shrink */}
          <div className="card-header flex flex-shrink-0 select-none items-center justify-between border-b border-base-200 bg-base-100 p-4">
            <AgentHeader selectedPersona={selectedPersona} />
            <CloseAgentBtn />
          </div>

          {/* Body wrapper: takes remaining space */}
          <div className="flex-1 min-h-0">
            {!isConnected ? (
              <AgentConnectBtn
                selectedPersona={selectedPersona}
                setSelectedPersona={setSelectedPersona}
              />
            ) : (
              // Inner layout: column with scrollable middle
              <div className="flex size-full min-h-0 flex-col">
                {/* This is the “body” that should take the rest of the space */}
                <div className="flex-1 min-h-0 overflow-auto">
                  <Avatar />
                </div>

                {/* Footer/input: fixed, doesn’t shrink */}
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

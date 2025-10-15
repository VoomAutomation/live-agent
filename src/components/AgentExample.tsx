import { Agent } from "@live-agent";
import { useEffect, useMemo, useState } from "react";
import { AgentTrigger } from "@/components/Agent/Trigger";
import { DraggablePanel } from "@/components/Agent/DraggablePanel";
import { CloseAgentBtn } from "@/components/Agent/CloseAgentBtn";
import type { Persona } from "@live-agent/types";
import { AgentHeader } from "@/components/Agent/Header";
import { AgentConnectBtn } from "@/components/Agent/ConnectBtn";
import { AgentMessages } from "@/components/Agent/Messages";
import { AgentInput } from "@/components/Agent/Input";


export function AgentExample() {
  const [isExpanded, setExpanded] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>();

  const triggerLabel = useMemo(
    () => selectedPersona?.name ?? "Voom",
    [selectedPersona],
  );

  useEffect(() => {
    const openHandler = (_: Event) => setExpanded(true);
    window.addEventListener("agent:open", openHandler as EventListener);

    const closeHandler = (_: Event) => {
      setExpanded(false);
      // Reset selection when closing
      setSelectedPersona(null);
    };
    window.addEventListener("agent:close", closeHandler as EventListener);
    return () => {
      window.removeEventListener("agent:open", openHandler as EventListener);
      window.removeEventListener("agent:close", closeHandler as EventListener);
    }
  }, []);

  if (!isExpanded) {
    return (
      <AgentTrigger triggerLabel={triggerLabel} />
    );
  }

  return (
    <DraggablePanel>
      {({ onPointerDown }) => (<>
        <div className="absolute -right-2 -top-2 z-10">
          <CloseAgentBtn />
        </div>

        <Agent
          className="card flex size-full min-h-0 flex-col overflow-hidden"
          defaultMode="audio"
        >
          {({
            isConnected,
            mode,
            micState,
            handleToggleMode,
            handleToggleMic,
          }) => (
            <>
              {/* Header (drag handle) */}
              <div
                className="card-header flex flex-shrink-0 select-none items-center justify-between border-b border-base-200 bg-base-100 p-4 cursor-grab active:cursor-grabbing touch-none"
                onPointerDown={onPointerDown}
              >
                <AgentHeader selectedPersona={selectedPersona} />
              </div>

              {/* Body */}
              <div className="flex size-full min-h-0 flex-col">
                {!isConnected ? (
                  <AgentConnectBtn
                    selectedPersona={selectedPersona}
                    setSelectedPersona={setSelectedPersona}
                  />
                ) : (
                  <>
                    <div className="flex-1 min-h-0 overflow-y-auto">
                      <AgentMessages />
                    </div>

                    <AgentInput
                      mode={mode}
                      onToggleMode={handleToggleMode}
                      micState={micState}
                      onToggleMic={handleToggleMic}
                    />
                  </>
                )}
              </div>
            </>
          )}
        </Agent>
      </>)}
    </DraggablePanel>
  );
}

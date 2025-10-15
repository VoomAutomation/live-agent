import { Agent } from "@live-agent";
import type { Persona } from "@live-agent/types";
import { PhoneOff, Volume2, VolumeX } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";


export type AgentHeaderProps = {
  selectedPersona: Persona | null | undefined;
};

export function AgentHeader({ selectedPersona }: AgentHeaderProps) {
  return <Agent.Header className="w-full lg:h-auto">
    {({
      isConnected: headerIsConnected,
      isMuted,
      onToggleMute,
      onDisconnect,
    }) => (
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="size-[40px] lg:size-[50px]">
            <AvatarImage
              src={selectedPersona?.image}
              alt={selectedPersona?.name}
              className="object-fill"
            />
            <AvatarFallback className="text-lg font-bold bg-primary text-primary-foreground">
              VM
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-sm lg:text-base text-base-content">
              {selectedPersona?.name ?? "Voom agent"}
            </h3>
            <Badge
              variant={headerIsConnected ? "default" : "destructive"}
              className={cn("text-xs", headerIsConnected && "bg-green-500 text-green-100")}
            >
              {headerIsConnected ? "Connected" : "Disconnected"}
            </Badge>
          </div>
        </div>

        {headerIsConnected && (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              onClick={onToggleMute}
              className={isMuted ? "text-destructive hover:text-destructive" : ""}
              title={isMuted ? "Unmute" : "Mute"}
              data-no-drag
              aria-pressed={isMuted}
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX /> : <Volume2 />}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              onClick={onDisconnect}
              className="text-destructive hover:text-destructive"
              title="Disconnect"
              data-no-drag
              aria-label="Disconnect"
            >
              <PhoneOff />
            </Button>
          </div>
        )}
      </div>
    )}
  </Agent.Header>
}

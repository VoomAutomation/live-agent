import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CloseAgentBtn() {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      onClick={() => window.dispatchEvent(new CustomEvent("agent:close"))}
      className="rounded-full border border-border bg-background hover:bg-accent"
      data-no-drag
      aria-label="Close chat"
    >
      <X />
    </Button>
  )
};

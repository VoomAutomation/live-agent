import { Button } from "@/components/ui/button";

export function AgentTrigger({ triggerLabel }: { triggerLabel: string }) {
  return <Button
    type="button"
    onClick={() =>
      window.dispatchEvent(new CustomEvent("agent:open"))
    }
    className="hidden lg:block rounded-full bg-gray-950 h-16 w-16 shadow-lg transition-transform duration-200 hover:scale-105 hover:shadow-xl"
    aria-label="Open Voom chat">
    <span className="text-sm font-bold text-white">{triggerLabel}</span>
  </Button>
}

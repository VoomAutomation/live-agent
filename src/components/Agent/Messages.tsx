import { Agent } from "@live-agent";
import { useCallback, useEffect, useRef } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function AgentMessages() {
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = useCallback((smooth = true) => {
    bottomRef.current?.scrollIntoView({
      behavior: smooth ? "smooth" : "auto",
      block: "end",
    });
  }, []);

  useEffect(() => {
    if (!listRef.current) return;
    const ro = new ResizeObserver(() => {
      // Whenever the list’s height changes (new text appended, images load, etc.)
      scrollToBottom(true);
    });
    ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [scrollToBottom]);

  return (
    <Agent.Messages className="h-full space-y-4 overflow-y-auto p-4">
      {({ messages }) => {
        const visible = messages.filter(
          (m) => typeof m.content === "string" && m.content.trim()
        );

        return (
          <div ref={listRef} className="space-y-4">
            {visible.map((m) => (
              <div
                key={m.id}
                className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}
              >
                <Avatar className="w-8 h-8">
                  <AvatarFallback 
                    className={`text-xs font-semibold ${
                      m.role === "user" 
                        ? "bg-accent text-accent-foreground" 
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    {m.role === "user" ? "U" : "VM"}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={`chat-bubble ${m.role === "user" ? "chat-bubble-accent" : "chat-bubble-primary"
                    } max-w-xs break-words`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
        );
      }}
    </Agent.Messages>
  );
}

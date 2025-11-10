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
    <Agent.Messages className="h-full overflow-hidden">
      {({ messages }) => {
        const visible = messages.filter(
          (m) => typeof m.content === "string" && m.content.trim()
        );

        return (
          <div
            ref={listRef}
            className="h-full overflow-y-auto p-4"
          >
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
              {visible.map((m) => {
                const isUser = m.role === "user";
                return (
                  <div
                    key={m.id}
                    className={`flex items-end gap-3 ${isUser ? "justify-end" : "justify-start"
                      }`}
                  >
                    {!isUser && (
                      <div className="flex-shrink-0">
                        <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                          VM
                        </div>
                      </div>
                    )}

                    <div
                      className={[
                        "rounded-2xl px-3 py-2 text-sm leading-relaxed",
                        "max-w-[80%] break-words whitespace-pre-wrap",
                        isUser
                          ? "bg-accent text-accent-foreground"
                          : "bg-primary/10 text-foreground"
                      ].join(" ")}
                    >
                      {m.content}
                    </div>

                    {isUser && (
                      <div className="flex-shrink-0">
                        <div className="grid h-8 w-8 place-items-center rounded-full bg-accent text-accent-foreground text-xs font-semibold">
                          U
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              <div ref={bottomRef} className="h-1" />
            </div>
          </div>
        );
      }}
    </Agent.Messages>
  );
}

import { Agent } from "@live-agent";
import { useEffect, useState } from "react";

function FadingMessage({
  children,
  durationMs = 5000,
}: {
  children: React.ReactNode;
  durationMs?: number;
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), durationMs);
    return () => clearTimeout(timer);
  }, [durationMs]);

  return (
    <div
      className={`transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"
        }`}
    >
      {children}
    </div>
  );
}

export default function ChatBubbles() {
  return (
    <>
      <Agent.Messages className="size-fit max-w-[150px] absolute left-0 top-0 z-50 p-4">
        {({ messages }) => {
          const lastAssistant = messages
            .filter((m) => m.role === "assistant")
            .pop();

          if (!lastAssistant) return null;

          const bubble = (
            <div className="rounded-2xl bg-blue-600 text-white px-4 py-2 shadow-lg max-w-[60ch]">
              {lastAssistant.content}
            </div>
          );

          return lastAssistant.isStreaming === false ? (
            <FadingMessage key={lastAssistant.id} durationMs={2000}>
              {bubble}
            </FadingMessage>
          ) : (
            <div key={lastAssistant.id}>{bubble}</div>
          );
        }}
      </Agent.Messages>

      <Agent.Messages className="size-fit max-w-[150px] absolute right-0 top-0 z-50 p-4">
        {({ messages }) => {
          const lastUser = messages
            .filter((m) => m.role !== "assistant")
            .pop();
          return lastUser ? (
            <FadingMessage key={lastUser.id} durationMs={2000}>
              <div className="rounded-2xl bg-gray-200 text-gray-900 px-4 py-2 shadow-lg max-w-[60ch]">
                {lastUser.content}
              </div>
            </FadingMessage>
          ) : null;
        }}
      </Agent.Messages>
    </>
  );
}

import { useCallback, useState } from "react";
import type { Message } from "../types";

export function useMessageManager() {
  const [messages, setMessages] = useState<Message[]>([]);

  const addMessage = useCallback((message: Omit<Message, "id">) => {
    setMessages((prev) => [...prev, { ...message, id: Date.now().toString() }]);
  }, []);

  const updateLastMessage = useCallback((updates: Partial<Message>) => {
    setMessages((prev) => {
      const last = prev.at(-1);
      if (!last) return prev;

      return [...prev.slice(0, -1), { ...last, ...updates }];
    });
  }, []);

  const appendToLastMessage = useCallback(
    (content: string, role?: Message["role"]) => {
      setMessages((prev) => {
        const last = prev.at(-1);
        if (last && (!role || last.role === role)) {
          return [
            ...prev.slice(0, -1),
            { ...last, content: last.content + content },
          ];
        }

        return [
          ...prev,
          {
            id: Date.now().toString(),
            role: role || "assistant",
            content,
          },
        ];
      });
    },
    [],
  );

  const markLastMessageInterrupted = useCallback(() => {
    setMessages((prev) => {
      const last = prev.at(-1);
      if (last?.role === "assistant" && last.isStreaming) {
        return [
          ...prev.slice(0, -1),
          { ...last, interrupted: true, isStreaming: false },
        ];
      }
      return prev;
    });
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    setMessages,
    addMessage,
    updateLastMessage,
    appendToLastMessage,
    markLastMessageInterrupted,
    clearMessages,
  };
}

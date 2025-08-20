import { useState as d, useCallback as n } from "react";
function f() {
  const [o, e] = d([]), i = n((s) => {
    e((t) => [...t, { ...s, id: Date.now().toString() }]);
  }, []), c = n((s) => {
    e((t) => {
      const a = t.at(-1);
      return a ? [...t.slice(0, -1), { ...a, ...s }] : t;
    });
  }, []), u = n(
    (s, t) => {
      e((a) => {
        const r = a.at(-1);
        return r && (!t || r.role === t) ? [
          ...a.slice(0, -1),
          { ...r, content: r.content + s }
        ] : [
          ...a,
          {
            id: Date.now().toString(),
            role: t || "assistant",
            content: s
          }
        ];
      });
    },
    []
  ), g = n(() => {
    e((s) => {
      const t = s.at(-1);
      return t?.role === "assistant" && t.isStreaming ? [
        ...s.slice(0, -1),
        { ...t, interrupted: !0, isStreaming: !1 }
      ] : s;
    });
  }, []), l = n(() => {
    e([]);
  }, []);
  return {
    messages: o,
    setMessages: e,
    addMessage: i,
    updateLastMessage: c,
    appendToLastMessage: u,
    markLastMessageInterrupted: g,
    clearMessages: l
  };
}
export {
  f as useMessageManager
};

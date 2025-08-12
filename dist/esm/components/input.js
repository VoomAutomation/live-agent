import { j as e } from "../_virtual/jsx-runtime.js";
import { useState as f } from "react";
import { useLiveChatContext as g } from "../context/LiveChatContext.js";
function C({
  mode: n,
  micState: r,
  onToggleMic: d,
  onToggleMode: o,
  children: s,
  className: l
}) {
  const { isConnected: t, sendMessage: p, stopAllAudio: a } = g(), [i, u] = f(""), x = {
    input: i,
    setInput: u,
    onSend: (c) => {
      c?.preventDefault(), !(!i.trim() || !t) && n === "text" && (a(), p(i, null), u(""));
    },
    isConnected: t,
    mode: n,
    micState: r,
    canToggleMic: t && n === "audio",
    onToggleMic: d,
    onToggleMode: o
  };
  return /* @__PURE__ */ e.jsx("div", { className: l, children: s ? s(x) : /* @__PURE__ */ e.jsx(b, { ...x }) });
}
function b({
  input: n,
  setInput: r,
  onSend: d,
  isConnected: o,
  mode: s,
  onToggleMode: l,
  micState: t,
  canToggleMic: p,
  onToggleMic: a
}) {
  return /* @__PURE__ */ e.jsx("form", { onSubmit: d, style: { padding: "16px", borderTop: "1px solid #eee" }, children: /* @__PURE__ */ e.jsxs("div", { style: { display: "flex", gap: "8px", alignItems: "center" }, children: [
    /* @__PURE__ */ e.jsx("button", { type: "button", onClick: l, children: s === "audio" ? "🎤" : "💬" }),
    s === "text" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "text",
          value: n,
          onChange: (i) => r(i.target.value),
          placeholder: "Type a message...",
          disabled: !o,
          style: { flex: 1, padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }
        }
      ),
      /* @__PURE__ */ e.jsx("button", { type: "submit", disabled: !n.trim() || !o, children: "Send" })
    ] }) : /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        onClick: a,
        disabled: !p,
        style: {
          flex: 1,
          padding: "8px",
          backgroundColor: t === "speaking" ? "#ff4444" : t === "idle" ? "#44ff44" : "#cccccc",
          border: "none",
          borderRadius: "4px"
        },
        children: [
          t === "off" && "Start Mic",
          t === "idle" && "Listening...",
          t === "speaking" && "Speaking..."
        ]
      }
    )
  ] }) });
}
export {
  C as ChatInput
};

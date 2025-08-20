import { j as t } from "../_virtual/jsx-runtime.js";
import { useLiveChatContext as l } from "../context/LiveChatContext.js";
function j({
  onClose: n,
  children: i,
  className: s
}) {
  const { isConnected: o, isMuted: e, setIsMuted: r, disconnect: d } = l(), c = {
    isConnected: o,
    isMuted: e,
    onToggleMute: () => r(!e),
    onDisconnect: d,
    onClose: n
  };
  return /* @__PURE__ */ t.jsx("div", { className: s, children: i ? i(c) : /* @__PURE__ */ t.jsx(x, { ...c }) });
}
function x({
  isConnected: n,
  isMuted: i,
  onToggleMute: s,
  onDisconnect: o,
  onClose: e
}) {
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx("div", { style: { display: "flex", alignItems: "center", gap: "12px" }, children: /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsx("div", { children: "Voomi" }),
      /* @__PURE__ */ t.jsx("div", { style: { fontSize: "12px", color: "#666" }, children: n ? "Connected" : "Disconnected" })
    ] }) }),
    n && /* @__PURE__ */ t.jsxs("div", { style: { display: "flex", gap: "8px" }, children: [
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: s, children: i ? "🔇" : "🔊" }),
      /* @__PURE__ */ t.jsx("button", { type: "button", onClick: o, children: "✕" }),
      e && /* @__PURE__ */ t.jsx("button", { type: "button", onClick: e, children: "×" })
    ] })
  ] });
}
export {
  j as ChatHeader
};

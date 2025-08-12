import { j as t } from "../_virtual/jsx-runtime.js";
import { useLiveChatContext as c } from "../context/LiveChatContext.js";
function x({
  children: n,
  className: e
}) {
  const { connect: r } = c(), o = { onConnect: r };
  return /* @__PURE__ */ t.jsx("div", { className: e, children: n ? n(o) : /* @__PURE__ */ t.jsx(i, { ...o }) });
}
function i({
  onConnect: n
}) {
  return /* @__PURE__ */ t.jsx("div", { style: { padding: "16px", textAlign: "center" }, children: /* @__PURE__ */ t.jsx("button", { type: "button", onClick: () => n({ persona: "DEFAULT" }), children: "Connect" }) });
}
export {
  x as ChatConnect
};

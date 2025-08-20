import { j as r } from "../_virtual/jsx-runtime.js";
import { useLiveChatContext as i } from "../context/LiveChatContext.js";
function d({
  children: e,
  className: t
}) {
  const { messages: s } = i(), o = { messages: s };
  return /* @__PURE__ */ r.jsx("div", { className: t, children: e ? e(o) : /* @__PURE__ */ r.jsx(n, { ...o }) });
}
function n({ messages: e }) {
  return /* @__PURE__ */ r.jsx("div", { style: { flex: 1, overflowY: "auto", padding: "16px" }, children: e.map((t) => /* @__PURE__ */ r.jsxs(
    "div",
    {
      style: {
        display: "flex",
        marginBottom: "16px",
        justifyContent: t.role === "user" ? "flex-end" : "flex-start"
      },
      children: [
        t.role !== "user" && /* @__PURE__ */ r.jsx("span", { style: { marginRight: "8px" }, children: "VM" }),
        /* @__PURE__ */ r.jsx(
          "div",
          {
            style: {
              maxWidth: "70%",
              padding: "8px 12px",
              borderRadius: "12px",
              backgroundColor: t.role === "user" ? "#007bff" : "#f1f1f1",
              color: t.role === "user" ? "white" : "black"
            },
            children: t.content
          }
        )
      ]
    },
    t.id
  )) });
}
export {
  d as ChatMessages
};

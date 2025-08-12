import { j as i } from "../_virtual/jsx-runtime.js";
import { createContext as n, useContext as s } from "react";
import { useLiveChat as v } from "../hooks/useLiveChat.js";
const e = n(void 0);
function x({ children: t, config: o }) {
  const r = v(o);
  return /* @__PURE__ */ i.jsx(e.Provider, { value: r, children: t });
}
function h() {
  const t = s(e);
  if (t === void 0)
    throw new Error("useLiveChatContext must be used within a LiveChatProvider");
  return t;
}
export {
  x as LiveChatProvider,
  h as useLiveChatContext
};

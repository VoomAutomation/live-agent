import { LiveChatAgent as e } from "./agent.js";
import { ChatConnect as o } from "./connect.js";
import { ChatHeader as m } from "./header.js";
import { ChatInput as i } from "./input.js";
import { ChatMessages as n } from "./messages.js";
import { LiveChatProvider as a } from "../context/LiveChatContext.js";
function r(t) {
  return e(t);
}
r.Provider = a;
r.Header = m;
r.Input = i;
r.Connect = o;
r.Messages = n;
export {
  r as Agent
};

import { LiveChatProvider } from "../context/index";
import { LiveChatAgent, type LiveChatAgentProps } from "./agent";
import { ChatConnect } from "./connect";
import { ChatHeader } from "./header";
import { ChatInput } from "./input";
import { ChatMessages } from "./messages";

export function Agent(props: LiveChatAgentProps) {
	return LiveChatAgent(props);
}

Agent.Provider = LiveChatProvider;
Agent.Header = ChatHeader;
Agent.Input = ChatInput;
Agent.Connect = ChatConnect;
Agent.Messages = ChatMessages;

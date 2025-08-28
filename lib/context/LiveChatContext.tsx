import { createContext, useContext } from "react";
import { useLiveChat } from "../hooks/useLiveChat";
import type { LiveChatConfig } from "../types";

const LiveChatContext = createContext<
	ReturnType<typeof useLiveChat> | undefined
>(undefined);

interface LiveChatProviderProps {
	children: React.ReactNode;
	config: LiveChatConfig;
}

export function LiveChatProvider({ children, config }: LiveChatProviderProps) {
	const liveChatState = useLiveChat(config);

	return (
		<LiveChatContext.Provider value={liveChatState}>
			{children}
		</LiveChatContext.Provider>
	);
}

export function useLiveChatContext() {
	const context = useContext(LiveChatContext);
	if (context === undefined) {
		throw new Error(
			"useLiveChatContext must be used within a LiveChatProvider",
		);
	}
	return context;
}

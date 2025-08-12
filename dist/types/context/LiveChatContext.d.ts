import { LiveChatConfig } from '../types';
interface LiveChatProviderProps {
    children: React.ReactNode;
    config: LiveChatConfig;
}
export declare function LiveChatProvider({ children, config }: LiveChatProviderProps): import("react/jsx-runtime").JSX.Element;
export declare function useLiveChatContext(): {
    messages: import('../types').Message[];
    isConnected: boolean;
    isMuted: boolean;
    setIsMuted: import('react').Dispatch<import('react').SetStateAction<boolean>>;
    connect: (options?: import('../types').ConnectOptions) => void;
    disconnect: () => void;
    sendMessage: (text: string | null, audio: string | null) => boolean;
    audioEnd: () => boolean;
    stopAllAudio: () => void;
    setMessages: import('react').Dispatch<import('react').SetStateAction<import('../types').Message[]>>;
    addMessage: (message: Omit<import('../types').Message, "id">) => void;
    clearMessages: () => void;
};
export {};

import { ConnectOptions, MicState, ChatMode } from '../types';
export interface UseAgentOptions {
    defaultExpanded?: boolean;
    defaultMode?: ChatMode;
}
export declare function useAgent({ defaultMode, }: UseAgentOptions): {
    messages: import('../types').Message[];
    input: string;
    setInput: import('react').Dispatch<import('react').SetStateAction<string>>;
    isConnected: boolean;
    isMuted: boolean;
    mode: ChatMode;
    micState: MicState;
    canToggleMic: boolean;
    handleSend: (e?: React.FormEvent) => void;
    handleToggleMute: () => void;
    handleToggleMode: () => void;
    handleToggleMic: () => void;
    handleConnect: (options?: ConnectOptions) => void;
    handleDisconnect: () => void;
};

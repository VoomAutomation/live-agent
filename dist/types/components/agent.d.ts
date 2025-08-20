import { ChatMode, MicState } from '../types';
export interface LiveChatAgentRenderProps {
    isConnected: boolean;
    mode: ChatMode;
    micState: MicState;
    handleToggleMode: () => void;
    handleToggleMic: () => void;
}
export interface LiveChatAgentProps {
    defaultExpanded?: boolean;
    defaultMode?: ChatMode;
    children: (props: LiveChatAgentRenderProps) => React.ReactNode;
    className?: string;
}
export declare function LiveChatAgent({ children, className, defaultMode, }: LiveChatAgentProps): import("react/jsx-runtime").JSX.Element;

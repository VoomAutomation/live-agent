import { ChatMode, MicState } from '../types';
export interface ChatInputRenderProps {
    input: string;
    setInput: (value: string) => void;
    onSend: (e?: React.FormEvent) => void;
    isConnected: boolean;
    mode: ChatMode;
    micState: MicState;
    canToggleMic: boolean;
    onToggleMic: () => void;
    onToggleMode: () => void;
}
export interface ChatInputProps {
    mode: ChatMode;
    micState: MicState;
    onToggleMic: () => void;
    onToggleMode: () => void;
    children?: (props: ChatInputRenderProps) => React.ReactNode;
    className?: string;
}
export declare function ChatInput({ mode, micState, onToggleMic, onToggleMode, children, className, }: ChatInputProps): import("react/jsx-runtime").JSX.Element;

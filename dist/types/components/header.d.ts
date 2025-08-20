export interface HeaderRenderProps {
    isConnected: boolean;
    isMuted: boolean;
    onToggleMute: () => void;
    onDisconnect: () => void;
    onClose?: () => void;
}
export interface HeaderProps {
    onClose?: () => void;
    children?: (props: HeaderRenderProps) => React.ReactNode;
    className?: string;
}
export declare function ChatHeader({ onClose, children, className, }: HeaderProps): import("react/jsx-runtime").JSX.Element;

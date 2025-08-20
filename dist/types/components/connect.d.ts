import { ConnectOptions } from '../types';
export interface ChatConnectRenderProps {
    onConnect: (options?: ConnectOptions) => void;
}
export interface ChatConnectProps {
    children?: (props: ChatConnectRenderProps) => React.ReactNode;
    className?: string;
}
export declare function ChatConnect({ children, className, }: ChatConnectProps): import("react/jsx-runtime").JSX.Element;

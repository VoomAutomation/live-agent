import { Message } from '../types';
export interface ChatMessagesRenderProps {
    messages: Message[];
}
export interface ChatMessagesProps {
    children?: (props: ChatMessagesRenderProps) => React.ReactNode;
    className?: string;
}
export declare function ChatMessages({ children, className, }: ChatMessagesProps): import("react/jsx-runtime").JSX.Element;

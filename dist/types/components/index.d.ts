import { LiveChatAgentProps } from './agent';
import { ChatConnect } from './connect';
import { ChatHeader } from './header';
import { ChatInput } from './input';
import { ChatMessages } from './messages';
import { LiveChatProvider } from '../context/index';
export declare function Agent(props: LiveChatAgentProps): import("react/jsx-runtime").JSX.Element;
export declare namespace Agent {
    var Provider: typeof LiveChatProvider;
    var Header: typeof ChatHeader;
    var Input: typeof ChatInput;
    var Connect: typeof ChatConnect;
    var Messages: typeof ChatMessages;
}

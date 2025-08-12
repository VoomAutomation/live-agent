import { useLiveChatContext } from "../context";
import type { Message } from "../types";

export interface ChatMessagesRenderProps {
  messages: Message[];
}

export interface ChatMessagesProps {
  children?: (props: ChatMessagesRenderProps) => React.ReactNode;
  className?: string;
}

export function ChatMessages({
  children,
  className,
}: ChatMessagesProps) {
  const { messages } = useLiveChatContext();
  const props: ChatMessagesRenderProps = { messages };

  return (
    <div className={className}>
      {children ? children(props) : (
        <DefaultMessages {...props} />
      )}
    </div>
  );
}

function DefaultMessages({ messages }: ChatMessagesRenderProps) {
  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
      {messages.map((message) => (
        <div
          key={message.id}
          style={{
            display: 'flex',
            marginBottom: '16px',
            justifyContent: message.role === "user" ? 'flex-end' : 'flex-start',
          }}
        >
          {message.role !== "user" && <span style={{ marginRight: '8px' }}>VM</span>}
          <div
            style={{
              maxWidth: '70%',
              padding: '8px 12px',
              borderRadius: '12px',
              backgroundColor: message.role === "user" ? '#007bff' : '#f1f1f1',
              color: message.role === "user" ? 'white' : 'black',
            }}
          >
            {message.content}
          </div>
        </div>
      ))}
    </div>
  );
}

import { useLiveChatContext } from "../context";
import type { ConnectOptions } from "../types";

export interface ChatConnectRenderProps {
  onConnect: (options?: ConnectOptions) => void;
}

export interface ChatConnectProps {
  children?: (props: ChatConnectRenderProps) => React.ReactNode;
  className?: string;
}

export function ChatConnect({
  children,
  className,
}: ChatConnectProps) {
  const { connect } = useLiveChatContext();

  const props: ChatConnectRenderProps = { onConnect: connect };

  return (
    <div className={className}>
      {children ? children(props) : (
        <DefaultConnect {...props} />
      )}
    </div>
  );
}

function DefaultConnect({
  onConnect,
}: ChatConnectRenderProps) {
  return (
    <div style={{ padding: '16px', textAlign: 'center' }}>
      <button type="button" onClick={() => onConnect({ persona: "DEFAULT" })}>
        Connect
      </button>
    </div>
  );
}

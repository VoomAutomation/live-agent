import { useLiveChatContext } from "../context";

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

export function ChatHeader({
  onClose,
  children,
  className,
}: HeaderProps) {
  const { isConnected, isMuted, setIsMuted, disconnect } = useLiveChatContext();

  const props: HeaderRenderProps = {
    isConnected,
    isMuted,
    onToggleMute: () => setIsMuted(!isMuted),
    onDisconnect: disconnect,
    onClose,
  };

  return (
    <div className={className}>
      {children ? children(props) : <DefaultHeader {...props} />}
    </div>
  );
}

function DefaultHeader({
  isConnected,
  isMuted,
  onToggleMute,
  onDisconnect,
  onClose,
}: HeaderRenderProps) {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div>
          <div>Voomi</div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </div>
        </div>
      </div>
      {isConnected && (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="button" onClick={onToggleMute}>
            {isMuted ? '🔇' : '🔊'}
          </button>
          <button type="button" onClick={onDisconnect}>✕</button>
          {onClose && <button type="button" onClick={onClose}>×</button>}
        </div>
      )}
    </>
  );
}

import { LiveChatConfig, ConnectOptions, MessageManagerMethods, AudioManagerMethods } from '../types';
export declare function useWebSocketManager(config: LiveChatConfig, messageManager: MessageManagerMethods, audioManager: AudioManagerMethods): {
    isConnected: boolean;
    connect: (options?: ConnectOptions) => void;
    disconnect: () => void;
    sendMessage: (text: string | null, audio: string | null) => boolean;
    sendAudioEnd: () => boolean;
};

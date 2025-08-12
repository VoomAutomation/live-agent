export type ExtractRenderProps<T> = NonNullable<T> extends (props: infer P) => any ? P : never;
export type ChatMode = "audio" | "text";
export interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    isStreaming?: boolean;
    interrupted?: boolean;
}
export type AgentAction = {
    action: "navigate-url";
    action_data: unknown;
};
export type WebSocketMessage = {
    type: "connected";
} | {
    type: "tool_call_response";
    data: AgentAction;
} | {
    type: "interruption";
    data: string;
} | {
    type: "text-delta";
    data: string;
} | {
    type: "audio-delta";
    data: string;
} | {
    type: "input_transcription-delta";
    data: string;
} | {
    type: "output_transcription-delta";
    data: string;
};
export type Persona = string;
export type ConnectOptions = Record<string, unknown> & {
    persona: Persona;
};
type ToolCallActions = Extract<WebSocketMessage, {
    type: "tool_call_response";
}>["data"]["action"];
type ToolCallActionMap = {
    [A in ToolCallActions]: Extract<WebSocketMessage, {
        type: "tool_call_response";
    }>["data"] extends {
        action: A;
        action_data: infer D;
    } ? D : never;
};
export interface LiveChatConfig {
    wsUrl: string;
    autoReconnect: boolean;
    reconnectDelay: number;
    actionCallbacks?: {
        [K in keyof ToolCallActionMap]?: (data: ToolCallActionMap[K]) => void;
    };
}
export interface AudioManagerState {
    isMuted: boolean;
    isProcessing: boolean;
}
export type MicState = "idle" | "listening" | "speaking" | "off";
export interface MessageManagerMethods {
    addMessage: (message: Omit<Message, "id">) => void;
    updateLastMessage: (updates: Partial<Message>) => void;
    appendToLastMessage: (content: string, role?: Message["role"]) => void;
    markLastMessageInterrupted: () => void;
    clearMessages: () => void;
    setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}
export interface AudioManagerMethods {
    processAudioBuffer: (audioData: string) => void;
    stopAllAudio: () => void;
}
export interface WebSocketManagerMethods {
    connect: (options?: ConnectOptions) => void;
    disconnect: () => void;
    sendMessage: (text: string | null, audio: string | null) => boolean;
    sendAudioEnd: () => boolean;
}
export interface LiveChatMethods extends MessageManagerMethods, AudioManagerMethods, WebSocketManagerMethods {
    setIsMuted: (muted: boolean) => void;
}
export interface LiveChatState {
    messages: Message[];
    isConnected: boolean;
    isMuted: boolean;
}
export {};

export type * from "../components/agent"
export type * from "../components/connect"
export type * from "../components/header"
export type * from "../components/input"
export type * from "../components/messages"

export type ExtractRenderProps<T> = NonNullable<T> extends (props: infer P) => any
  ? P
  : never;

export type ChatMode = "audio" | "text";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  isStreaming?: boolean;
  interrupted?: boolean;
}

export type AgentAction = {
  action: string;
  action_data: unknown
}
export type WebSocketMessage =
  | { type: "connected" }
  | { type: "action"; data: AgentAction; }
  | { type: "text-delta"; data: string }
  | { type: "audio-delta"; data: string }
  | { type: "input_transcription-delta"; data: string }
  | { type: "output_transcription-delta"; data: string }
  | { type: "viseme-delta"; data: string }
  | { type: "end-turn"; data: null };


export type Persona = {
  name: string;
  dialect: string;
  language_code: string;
  gender: string;
  description: string;
  image: string;
};

export type ConnectOptions = Record<string, unknown> & {
  persona: Persona["name"]
}

type ToolCallActions = Extract<
  WebSocketMessage,
  { type: "action" }
>["data"]["action"];

type ToolCallActionMap = {
  [A in ToolCallActions]: Extract<
    WebSocketMessage,
    { type: "tool_call_response" }
  >["data"] extends { action: A; action_data: infer D }
  ? D
  : never;
};

export interface LiveChatConfig {
  baseUrl: string;
  projectId: string;
  actionCallbacks?: {
    [K in keyof ToolCallActionMap]?: {
      action: (
        data: ToolCallActionMap[K]
      ) => void;
      description: string
      data_type: string
    }
  };
  tablesId: {
    units: string;
    personas: string;
    features: string;
    additional_info: string;
    landmarks: string;
    masterplans: string;
    buildings: string;
    floors: string;
    units_informations: string;
    units_tours: string;
    masterplans_views: string;
    masterplans_tours: string;
    buildings_views: string;
  }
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
  endTurn: () => void;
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

import { Message } from '../types';
export declare function useMessageManager(): {
    messages: Message[];
    setMessages: import('react').Dispatch<import('react').SetStateAction<Message[]>>;
    addMessage: (message: Omit<Message, "id">) => void;
    updateLastMessage: (updates: Partial<Message>) => void;
    appendToLastMessage: (content: string, role?: Message["role"]) => void;
    markLastMessageInterrupted: () => void;
    clearMessages: () => void;
};

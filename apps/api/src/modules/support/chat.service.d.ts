import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
export interface ChatMessage {
    id: string;
    senderId: string;
    receiverId?: string;
    message: string;
    type: 'text' | 'image' | 'file';
    timestamp: Date;
    read: boolean;
}
export interface ChatSession {
    id: string;
    userId: string;
    merchantId?: string;
    supportAgentId?: string;
    status: 'active' | 'closed' | 'waiting';
    lastMessage?: ChatMessage;
    unreadCount: number;
    createdAt: Date;
}
export declare class ChatService {
    private prisma;
    private redisService;
    private readonly logger;
    constructor(prisma: PrismaService, redisService: RedisService);
    createChatSession(userId: string, merchantId?: string): Promise<ChatSession>;
    sendMessage(sessionId: string, senderId: string, message: string, type?: 'text' | 'image' | 'file'): Promise<ChatMessage>;
    getChatHistory(sessionId: string, limit?: number): Promise<ChatMessage[]>;
    getUserChatSessions(userId: string): Promise<ChatSession[]>;
    getMerchantChatSessions(merchantId: string): Promise<ChatSession[]>;
    markMessagesAsRead(sessionId: string, userId: string): Promise<void>;
    closeChatSession(sessionId: string): Promise<void>;
    getUnreadMessageCount(userId: string): Promise<number>;
    subscribeToChat(sessionId: string): Promise<any>;
}
//# sourceMappingURL=chat.service.d.ts.map
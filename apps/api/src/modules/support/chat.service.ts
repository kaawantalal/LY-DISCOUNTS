import { Injectable, Logger } from '@nestjs/common';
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

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name);

  constructor(
    private prisma: PrismaService,
    private redisService: RedisService,
  ) {}

  async createChatSession(userId: string, merchantId?: string): Promise<ChatSession> {
    const session = await this.prisma.chatSession.create({
      data: {
        userId,
        merchantId,
        status: 'active',
        unreadCount: 0,
      },
    });

    return session as ChatSession;
  }

  async sendMessage(
    sessionId: string,
    senderId: string,
    message: string,
    type: 'text' | 'image' | 'file' = 'text',
  ): Promise<ChatMessage> {
    const chatMessage = await this.prisma.chatMessage.create({
      data: {
        sessionId,
        senderId,
        message,
        type,
        timestamp: new Date(),
        read: false,
      },
    });

    // Update session last message and unread count
    await this.prisma.chatSession.update({
      where: { id: sessionId },
      data: {
        lastMessageId: chatMessage.id,
        unreadCount: { increment: 1 },
        updatedAt: new Date(),
      },
    });

    // Store in Redis for real-time delivery
    await this.redisService.getClient().publish(
      `chat:${sessionId}`,
      JSON.stringify(chatMessage),
    );

    return chatMessage as ChatMessage;
  }

  async getChatHistory(sessionId: string, limit: number = 50): Promise<ChatMessage[]> {
    const messages = await this.prisma.chatMessage.findMany({
      where: { sessionId },
      orderBy: { timestamp: 'desc' },
      take: limit,
    });

    return messages.reverse() as ChatMessage[];
  }

  async getUserChatSessions(userId: string): Promise<ChatSession[]> {
    const sessions = await this.prisma.chatSession.findMany({
      where: { userId },
      include: {
        lastMessage: true,
      },
      orderBy: { updatedAt: 'desc' },
    });

    return sessions.map(session => ({
      ...session,
      unreadCount: session.unreadCount,
      lastMessage: session.lastMessage,
    })) as ChatSession[];
  }

  async getMerchantChatSessions(merchantId: string): Promise<ChatSession[]> {
    const sessions = await this.prisma.chatSession.findMany({
      where: { merchantId },
      include: {
        user: true,
        lastMessage: true,
      },
      orderBy: { updatedAt: 'desc' },
    });

    return sessions.map(session => ({
      ...session,
      unreadCount: session.unreadCount,
      lastMessage: session.lastMessage,
    })) as ChatSession[];
  }

  async markMessagesAsRead(sessionId: string, userId: string): Promise<void> {
    await this.prisma.chatMessage.updateMany({
      where: {
        sessionId,
        senderId: { not: userId },
        read: false,
      },
      data: { read: true },
    });

    // Reset unread count for this user
    await this.prisma.chatSession.update({
      where: { id: sessionId },
      data: { unreadCount: 0 },
    });
  }

  async closeChatSession(sessionId: string): Promise<void> {
    await this.prisma.chatSession.update({
      where: { id: sessionId },
      data: { status: 'closed' },
    });
  }

  async getUnreadMessageCount(userId: string): Promise<number> {
    const result = await this.prisma.chatSession.aggregate({
      where: {
        userId,
        status: 'active',
      },
      _sum: {
        unreadCount: true,
      },
    });

    return result._sum.unreadCount || 0;
  }

  async subscribeToChat(sessionId: string): Promise<any> {
    // This would integrate with WebSocket or Server-Sent Events
    // For now, return a Redis subscriber
    return this.redisService.getClient().subscribe(`chat:${sessionId}`);
  }
}





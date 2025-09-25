"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ChatService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const redis_service_1 = require("../redis/redis.service");
let ChatService = ChatService_1 = class ChatService {
    prisma;
    redisService;
    logger = new common_1.Logger(ChatService_1.name);
    constructor(prisma, redisService) {
        this.prisma = prisma;
        this.redisService = redisService;
    }
    async createChatSession(userId, merchantId) {
        const session = await this.prisma.chatSession.create({
            data: {
                userId,
                merchantId,
                status: 'active',
                unreadCount: 0,
            },
        });
        return session;
    }
    async sendMessage(sessionId, senderId, message, type = 'text') {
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
        await this.redisService.getClient().publish(`chat:${sessionId}`, JSON.stringify(chatMessage));
        return chatMessage;
    }
    async getChatHistory(sessionId, limit = 50) {
        const messages = await this.prisma.chatMessage.findMany({
            where: { sessionId },
            orderBy: { timestamp: 'desc' },
            take: limit,
        });
        return messages.reverse();
    }
    async getUserChatSessions(userId) {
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
        }));
    }
    async getMerchantChatSessions(merchantId) {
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
        }));
    }
    async markMessagesAsRead(sessionId, userId) {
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
    async closeChatSession(sessionId) {
        await this.prisma.chatSession.update({
            where: { id: sessionId },
            data: { status: 'closed' },
        });
    }
    async getUnreadMessageCount(userId) {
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
    async subscribeToChat(sessionId) {
        // This would integrate with WebSocket or Server-Sent Events
        // For now, return a Redis subscriber
        return this.redisService.getClient().subscribe(`chat:${sessionId}`);
    }
};
exports.ChatService = ChatService;
exports.ChatService = ChatService = ChatService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        redis_service_1.RedisService])
], ChatService);
//# sourceMappingURL=chat.service.js.map
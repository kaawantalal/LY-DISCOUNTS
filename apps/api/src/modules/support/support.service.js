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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportService = void 0;
const common_1 = require("@nestjs/common");
const chat_service_1 = require("./chat.service");
const ticket_service_1 = require("./ticket.service");
let SupportService = class SupportService {
    chatService;
    ticketService;
    constructor(chatService, ticketService) {
        this.chatService = chatService;
        this.ticketService = ticketService;
    }
    async getSupportDashboard(userId) {
        const [chatSessions, tickets, unreadCount] = await Promise.all([
            this.chatService.getUserChatSessions(userId),
            this.ticketService.getUserTickets(userId),
            this.chatService.getUnreadMessageCount(userId),
        ]);
        return {
            chatSessions,
            tickets,
            unreadCount,
        };
    }
    async getMerchantSupportDashboard(merchantId) {
        const [chatSessions, tickets] = await Promise.all([
            this.chatService.getMerchantChatSessions(merchantId),
            this.ticketService.getAllTickets(),
        ]);
        return {
            chatSessions,
            tickets: tickets.tickets,
        };
    }
    async getAdminSupportDashboard() {
        const [ticketStats, recentTickets] = await Promise.all([
            this.ticketService.getTicketStats(),
            this.ticketService.getAllTickets('open', undefined, undefined, 1, 10),
        ]);
        return {
            ticketStats,
            recentTickets: recentTickets.tickets,
        };
    }
};
exports.SupportService = SupportService;
exports.SupportService = SupportService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [chat_service_1.ChatService,
        ticket_service_1.TicketService])
], SupportService);
//# sourceMappingURL=support.service.js.map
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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportController = void 0;
const common_1 = require("@nestjs/common");
const support_service_1 = require("./support.service");
const chat_service_1 = require("./chat.service");
const ticket_service_1 = require("./ticket.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
let SupportController = class SupportController {
    supportService;
    chatService;
    ticketService;
    constructor(supportService, chatService, ticketService) {
        this.supportService = supportService;
        this.chatService = chatService;
        this.ticketService = ticketService;
    }
    async getSupportDashboard(req) {
        return this.supportService.getSupportDashboard(req.user.id);
    }
    async createTicket(body, req) {
        return this.ticketService.createTicket(req.user.id, body.subject, body.description, body.category, body.priority);
    }
    async getUserTickets(req) {
        return this.ticketService.getUserTickets(req.user.id);
    }
    async getTicket(ticketId) {
        return this.ticketService.getTicket(ticketId);
    }
    async addTicketMessage(ticketId, body, req) {
        return this.ticketService.addTicketMessage(ticketId, req.user.id, body.message);
    }
    async getTicketMessages(ticketId) {
        return this.ticketService.getTicketMessages(ticketId);
    }
    async createChatSession(body, req) {
        return this.chatService.createChatSession(req.user.id, body.merchantId);
    }
    async getUserChatSessions(req) {
        return this.chatService.getUserChatSessions(req.user.id);
    }
    async sendChatMessage(sessionId, body, req) {
        return this.chatService.sendMessage(sessionId, req.user.id, body.message, body.type || 'text');
    }
    async getChatHistory(sessionId, limit = 50) {
        return this.chatService.getChatHistory(sessionId, limit);
    }
    async markMessagesAsRead(sessionId, req) {
        await this.chatService.markMessagesAsRead(sessionId, req.user.id);
        return { message: 'Messages marked as read' };
    }
    // Merchant endpoints
    async getMerchantSupportDashboard(req) {
        return this.supportService.getMerchantSupportDashboard(req.user.id);
    }
    async getMerchantChatSessions(req) {
        return this.chatService.getMerchantChatSessions(req.user.id);
    }
    // Admin endpoints
    async getAdminSupportDashboard() {
        return this.supportService.getAdminSupportDashboard();
    }
    async getAllTickets(status, priority, category, page = 1, limit = 20) {
        return this.ticketService.getAllTickets(status, priority, category, page, limit);
    }
    async assignTicket(ticketId, body) {
        return this.ticketService.assignTicket(ticketId, body.agentId);
    }
    async updateTicketStatus(ticketId, body) {
        return this.ticketService.updateTicketStatus(ticketId, body.status, body.agentId);
    }
};
exports.SupportController = SupportController;
__decorate([
    (0, common_1.Get)('dashboard'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getSupportDashboard", null);
__decorate([
    (0, common_1.Post)('tickets'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "createTicket", null);
__decorate([
    (0, common_1.Get)('tickets'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getUserTickets", null);
__decorate([
    (0, common_1.Get)('tickets/:ticketId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('ticketId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getTicket", null);
__decorate([
    (0, common_1.Post)('tickets/:ticketId/messages'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('ticketId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "addTicketMessage", null);
__decorate([
    (0, common_1.Get)('tickets/:ticketId/messages'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('ticketId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getTicketMessages", null);
__decorate([
    (0, common_1.Post)('chat/sessions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "createChatSession", null);
__decorate([
    (0, common_1.Get)('chat/sessions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getUserChatSessions", null);
__decorate([
    (0, common_1.Post)('chat/sessions/:sessionId/messages'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "sendChatMessage", null);
__decorate([
    (0, common_1.Get)('chat/sessions/:sessionId/messages'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getChatHistory", null);
__decorate([
    (0, common_1.Post)('chat/sessions/:sessionId/read'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('sessionId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "markMessagesAsRead", null);
__decorate([
    (0, common_1.Get)('merchant/dashboard'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('merchant'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getMerchantSupportDashboard", null);
__decorate([
    (0, common_1.Get)('merchant/chat/sessions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('merchant'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getMerchantChatSessions", null);
__decorate([
    (0, common_1.Get)('admin/dashboard'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getAdminSupportDashboard", null);
__decorate([
    (0, common_1.Get)('admin/tickets'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Query)('status')),
    __param(1, (0, common_1.Query)('priority')),
    __param(2, (0, common_1.Query)('category')),
    __param(3, (0, common_1.Query)('page')),
    __param(4, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Number, Number]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "getAllTickets", null);
__decorate([
    (0, common_1.Post)('admin/tickets/:ticketId/assign'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('ticketId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "assignTicket", null);
__decorate([
    (0, common_1.Post)('admin/tickets/:ticketId/status'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('ticketId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], SupportController.prototype, "updateTicketStatus", null);
exports.SupportController = SupportController = __decorate([
    (0, common_1.Controller)('support'),
    __metadata("design:paramtypes", [support_service_1.SupportService,
        chat_service_1.ChatService,
        ticket_service_1.TicketService])
], SupportController);
//# sourceMappingURL=support.controller.js.map
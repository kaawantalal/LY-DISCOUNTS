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
var TicketService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TicketService = TicketService_1 = class TicketService {
    prisma;
    logger = new common_1.Logger(TicketService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createTicket(userId, subject, description, category, priority = 'MEDIUM') {
        const ticket = await this.prisma.supportTicket.create({
            data: {
                userId,
                subject,
                description,
                category,
                priority,
                status: 'OPEN',
            },
        });
        // Add initial message
        await this.prisma.ticketMessage.create({
            data: {
                ticketId: ticket.id,
                senderId: userId,
                message: description,
                isInternal: false,
            },
        });
        return ticket;
    }
    async getTicket(ticketId) {
        const ticket = await this.prisma.supportTicket.findUnique({
            where: { id: ticketId },
        });
        if (!ticket) {
            throw new common_1.NotFoundException('Ticket not found');
        }
        return ticket;
    }
    async getUserTickets(userId) {
        const tickets = await this.prisma.supportTicket.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        return tickets;
    }
    async getAllTickets(status, priority, category, page = 1, limit = 20) {
        const where = {};
        if (status)
            where.status = status;
        if (priority)
            where.priority = priority;
        if (category)
            where.category = category;
        const [tickets, total] = await Promise.all([
            this.prisma.supportTicket.findMany({
                where,
                include: {
                    user: true,
                    assignedAgent: true,
                },
                orderBy: { createdAt: 'desc' },
                skip: (page - 1) * limit,
                take: limit,
            }),
            this.prisma.supportTicket.count({ where }),
        ]);
        return {
            tickets: tickets,
            total,
        };
    }
    async updateTicketStatus(ticketId, status, agentId) {
        const updateData = { status };
        if (agentId) {
            updateData.assignedAgentId = agentId;
        }
        if (status === 'RESOLVED' || status === 'CLOSED') {
            updateData.resolvedAt = new Date();
        }
        const ticket = await this.prisma.supportTicket.update({
            where: { id: ticketId },
            data: updateData,
        });
        return ticket;
    }
    async addTicketMessage(ticketId, senderId, message, isInternal = false) {
        const ticketMessage = await this.prisma.ticketMessage.create({
            data: {
                ticketId,
                senderId,
                message,
                isInternal,
            },
        });
        // Update ticket timestamp
        await this.prisma.supportTicket.update({
            where: { id: ticketId },
            data: { updatedAt: new Date() },
        });
        return ticketMessage;
    }
    async getTicketMessages(ticketId) {
        const messages = await this.prisma.ticketMessage.findMany({
            where: { ticketId },
            orderBy: { createdAt: 'asc' },
        });
        return messages;
    }
    async assignTicket(ticketId, agentId) {
        const ticket = await this.prisma.supportTicket.update({
            where: { id: ticketId },
            data: {
                assignedAgentId: agentId,
                status: 'IN_PROGRESS',
            },
        });
        return ticket;
    }
    async getTicketStats() {
        const [open, inProgress, resolved, closed] = await Promise.all([
            this.prisma.supportTicket.count({ where: { status: 'OPEN' } }),
            this.prisma.supportTicket.count({ where: { status: 'IN_PROGRESS' } }),
            this.prisma.supportTicket.count({ where: { status: 'RESOLVED' } }),
            this.prisma.supportTicket.count({ where: { status: 'CLOSED' } }),
        ]);
        // Calculate average resolution time
        const resolvedTickets = await this.prisma.supportTicket.findMany({
            where: {
                status: { in: ['RESOLVED', 'CLOSED'] },
                resolvedAt: { not: null },
            },
            select: {
                createdAt: true,
                resolvedAt: true,
            },
        });
        const avgResolutionTime = resolvedTickets.length > 0
            ? resolvedTickets.reduce((acc, ticket) => {
                const resolutionTime = ticket.resolvedAt.getTime() - ticket.createdAt.getTime();
                return acc + resolutionTime;
            }, 0) / resolvedTickets.length / (1000 * 60 * 60) // Convert to hours
            : 0;
        return {
            open,
            inProgress,
            resolved,
            closed,
            avgResolutionTime,
        };
    }
};
exports.TicketService = TicketService;
exports.TicketService = TicketService = TicketService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TicketService);
//# sourceMappingURL=ticket.service.js.map
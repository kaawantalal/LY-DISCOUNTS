import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  description: string;
  category: 'TECHNICAL' | 'BILLING' | 'GENERAL' | 'COMPLAINT' | 'SUGGESTION';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  assignedAgentId?: string;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  senderId: string;
  message: string;
  isInternal: boolean;
  createdAt: Date;
}

@Injectable()
export class TicketService {
  private readonly logger = new Logger(TicketService.name);

  constructor(private prisma: PrismaService) {}

  async createTicket(
    userId: string,
    subject: string,
    description: string,
    category: 'TECHNICAL' | 'BILLING' | 'GENERAL' | 'COMPLAINT' | 'SUGGESTION',
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' = 'MEDIUM',
  ): Promise<SupportTicket> {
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

    return ticket as SupportTicket;
  }

  async getTicket(ticketId: string): Promise<SupportTicket> {
    const ticket = await this.prisma.supportTicket.findUnique({
      where: { id: ticketId },
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    return ticket as SupportTicket;
  }

  async getUserTickets(userId: string): Promise<SupportTicket[]> {
    const tickets = await this.prisma.supportTicket.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    return tickets as SupportTicket[];
  }

  async getAllTickets(
    status?: string,
    priority?: string,
    category?: string,
    page: number = 1,
    limit: number = 20,
  ): Promise<{ tickets: SupportTicket[]; total: number }> {
    const where: any = {};
    
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (category) where.category = category;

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
      tickets: tickets as SupportTicket[],
      total,
    };
  }

  async updateTicketStatus(
    ticketId: string,
    status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED',
    agentId?: string,
  ): Promise<SupportTicket> {
    const updateData: any = { status };
    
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

    return ticket as SupportTicket;
  }

  async addTicketMessage(
    ticketId: string,
    senderId: string,
    message: string,
    isInternal: boolean = false,
  ): Promise<TicketMessage> {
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

    return ticketMessage as TicketMessage;
  }

  async getTicketMessages(ticketId: string): Promise<TicketMessage[]> {
    const messages = await this.prisma.ticketMessage.findMany({
      where: { ticketId },
      orderBy: { createdAt: 'asc' },
    });

    return messages as TicketMessage[];
  }

  async assignTicket(ticketId: string, agentId: string): Promise<SupportTicket> {
    const ticket = await this.prisma.supportTicket.update({
      where: { id: ticketId },
      data: {
        assignedAgentId: agentId,
        status: 'IN_PROGRESS',
      },
    });

    return ticket as SupportTicket;
  }

  async getTicketStats(): Promise<{
    open: number;
    inProgress: number;
    resolved: number;
    closed: number;
    avgResolutionTime: number;
  }> {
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
}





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
export declare class TicketService {
    private prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    createTicket(userId: string, subject: string, description: string, category: 'TECHNICAL' | 'BILLING' | 'GENERAL' | 'COMPLAINT' | 'SUGGESTION', priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'): Promise<SupportTicket>;
    getTicket(ticketId: string): Promise<SupportTicket>;
    getUserTickets(userId: string): Promise<SupportTicket[]>;
    getAllTickets(status?: string, priority?: string, category?: string, page?: number, limit?: number): Promise<{
        tickets: SupportTicket[];
        total: number;
    }>;
    updateTicketStatus(ticketId: string, status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED', agentId?: string): Promise<SupportTicket>;
    addTicketMessage(ticketId: string, senderId: string, message: string, isInternal?: boolean): Promise<TicketMessage>;
    getTicketMessages(ticketId: string): Promise<TicketMessage[]>;
    assignTicket(ticketId: string, agentId: string): Promise<SupportTicket>;
    getTicketStats(): Promise<{
        open: number;
        inProgress: number;
        resolved: number;
        closed: number;
        avgResolutionTime: number;
    }>;
}
//# sourceMappingURL=ticket.service.d.ts.map
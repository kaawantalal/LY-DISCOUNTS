import { SupportService } from './support.service';
import { ChatService } from './chat.service';
import { TicketService } from './ticket.service';
export declare class SupportController {
    private readonly supportService;
    private readonly chatService;
    private readonly ticketService;
    constructor(supportService: SupportService, chatService: ChatService, ticketService: TicketService);
    getSupportDashboard(req: any): Promise<{
        chatSessions: import("./chat.service").ChatSession[];
        tickets: import("./ticket.service").SupportTicket[];
        unreadCount: number;
    }>;
    createTicket(body: {
        subject: string;
        description: string;
        category: string;
        priority?: string;
    }, req: any): Promise<import("./ticket.service").SupportTicket>;
    getUserTickets(req: any): Promise<import("./ticket.service").SupportTicket[]>;
    getTicket(ticketId: string): Promise<import("./ticket.service").SupportTicket>;
    addTicketMessage(ticketId: string, body: {
        message: string;
    }, req: any): Promise<import("./ticket.service").TicketMessage>;
    getTicketMessages(ticketId: string): Promise<import("./ticket.service").TicketMessage[]>;
    createChatSession(body: {
        merchantId?: string;
    }, req: any): Promise<import("./chat.service").ChatSession>;
    getUserChatSessions(req: any): Promise<import("./chat.service").ChatSession[]>;
    sendChatMessage(sessionId: string, body: {
        message: string;
        type?: string;
    }, req: any): Promise<import("./chat.service").ChatMessage>;
    getChatHistory(sessionId: string, limit?: number): Promise<import("./chat.service").ChatMessage[]>;
    markMessagesAsRead(sessionId: string, req: any): Promise<{
        message: string;
    }>;
    getMerchantSupportDashboard(req: any): Promise<{
        chatSessions: import("./chat.service").ChatSession[];
        tickets: import("./ticket.service").SupportTicket[];
    }>;
    getMerchantChatSessions(req: any): Promise<import("./chat.service").ChatSession[]>;
    getAdminSupportDashboard(): Promise<{
        ticketStats: {
            open: number;
            inProgress: number;
            resolved: number;
            closed: number;
            avgResolutionTime: number;
        };
        recentTickets: import("./ticket.service").SupportTicket[];
    }>;
    getAllTickets(status?: string, priority?: string, category?: string, page?: number, limit?: number): Promise<{
        tickets: import("./ticket.service").SupportTicket[];
        total: number;
    }>;
    assignTicket(ticketId: string, body: {
        agentId: string;
    }): Promise<import("./ticket.service").SupportTicket>;
    updateTicketStatus(ticketId: string, body: {
        status: string;
        agentId?: string;
    }): Promise<import("./ticket.service").SupportTicket>;
}
//# sourceMappingURL=support.controller.d.ts.map
import { ChatService } from './chat.service';
import { TicketService } from './ticket.service';
export declare class SupportService {
    private chatService;
    private ticketService;
    constructor(chatService: ChatService, ticketService: TicketService);
    getSupportDashboard(userId: string): Promise<{
        chatSessions: import("./chat.service").ChatSession[];
        tickets: import("./ticket.service").SupportTicket[];
        unreadCount: number;
    }>;
    getMerchantSupportDashboard(merchantId: string): Promise<{
        chatSessions: import("./chat.service").ChatSession[];
        tickets: import("./ticket.service").SupportTicket[];
    }>;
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
}
//# sourceMappingURL=support.service.d.ts.map
import { Injectable } from '@nestjs/common';
import { ChatService } from './chat.service';
import { TicketService } from './ticket.service';

@Injectable()
export class SupportService {
  constructor(
    private chatService: ChatService,
    private ticketService: TicketService,
  ) {}

  async getSupportDashboard(userId: string) {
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

  async getMerchantSupportDashboard(merchantId: string) {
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
}





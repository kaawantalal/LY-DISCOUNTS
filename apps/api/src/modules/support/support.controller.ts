import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { SupportService } from './support.service';
import { ChatService } from './chat.service';
import { TicketService } from './ticket.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('support')
export class SupportController {
  constructor(
    private readonly supportService: SupportService,
    private readonly chatService: ChatService,
    private readonly ticketService: TicketService,
  ) {}

  @Get('dashboard')
  @UseGuards(JwtAuthGuard)
  async getSupportDashboard(@Request() req) {
    return this.supportService.getSupportDashboard(req.user.id);
  }

  @Post('tickets')
  @UseGuards(JwtAuthGuard)
  async createTicket(
    @Body() body: {
      subject: string;
      description: string;
      category: string;
      priority?: string;
    },
    @Request() req,
  ) {
    return this.ticketService.createTicket(
      req.user.id,
      body.subject,
      body.description,
      body.category,
      body.priority,
    );
  }

  @Get('tickets')
  @UseGuards(JwtAuthGuard)
  async getUserTickets(@Request() req) {
    return this.ticketService.getUserTickets(req.user.id);
  }

  @Get('tickets/:ticketId')
  @UseGuards(JwtAuthGuard)
  async getTicket(@Param('ticketId') ticketId: string) {
    return this.ticketService.getTicket(ticketId);
  }

  @Post('tickets/:ticketId/messages')
  @UseGuards(JwtAuthGuard)
  async addTicketMessage(
    @Param('ticketId') ticketId: string,
    @Body() body: { message: string },
    @Request() req,
  ) {
    return this.ticketService.addTicketMessage(ticketId, req.user.id, body.message);
  }

  @Get('tickets/:ticketId/messages')
  @UseGuards(JwtAuthGuard)
  async getTicketMessages(@Param('ticketId') ticketId: string) {
    return this.ticketService.getTicketMessages(ticketId);
  }

  @Post('chat/sessions')
  @UseGuards(JwtAuthGuard)
  async createChatSession(
    @Body() body: { merchantId?: string },
    @Request() req,
  ) {
    return this.chatService.createChatSession(req.user.id, body.merchantId);
  }

  @Get('chat/sessions')
  @UseGuards(JwtAuthGuard)
  async getUserChatSessions(@Request() req) {
    return this.chatService.getUserChatSessions(req.user.id);
  }

  @Post('chat/sessions/:sessionId/messages')
  @UseGuards(JwtAuthGuard)
  async sendChatMessage(
    @Param('sessionId') sessionId: string,
    @Body() body: { message: string; type?: string },
    @Request() req,
  ) {
    return this.chatService.sendMessage(
      sessionId,
      req.user.id,
      body.message,
      body.type || 'text',
    );
  }

  @Get('chat/sessions/:sessionId/messages')
  @UseGuards(JwtAuthGuard)
  async getChatHistory(
    @Param('sessionId') sessionId: string,
    @Query('limit') limit: number = 50,
  ) {
    return this.chatService.getChatHistory(sessionId, limit);
  }

  @Post('chat/sessions/:sessionId/read')
  @UseGuards(JwtAuthGuard)
  async markMessagesAsRead(@Param('sessionId') sessionId: string, @Request() req) {
    await this.chatService.markMessagesAsRead(sessionId, req.user.id);
    return { message: 'Messages marked as read' };
  }

  // Merchant endpoints
  @Get('merchant/dashboard')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('merchant')
  async getMerchantSupportDashboard(@Request() req) {
    return this.supportService.getMerchantSupportDashboard(req.user.id);
  }

  @Get('merchant/chat/sessions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('merchant')
  async getMerchantChatSessions(@Request() req) {
    return this.chatService.getMerchantChatSessions(req.user.id);
  }

  // Admin endpoints
  @Get('admin/dashboard')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async getAdminSupportDashboard() {
    return this.supportService.getAdminSupportDashboard();
  }

  @Get('admin/tickets')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async getAllTickets(
    @Query('status') status?: string,
    @Query('priority') priority?: string,
    @Query('category') category?: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
  ) {
    return this.ticketService.getAllTickets(status, priority, category, page, limit);
  }

  @Post('admin/tickets/:ticketId/assign')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async assignTicket(
    @Param('ticketId') ticketId: string,
    @Body() body: { agentId: string },
  ) {
    return this.ticketService.assignTicket(ticketId, body.agentId);
  }

  @Post('admin/tickets/:ticketId/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async updateTicketStatus(
    @Param('ticketId') ticketId: string,
    @Body() body: { status: string; agentId?: string },
  ) {
    return this.ticketService.updateTicketStatus(ticketId, body.status, body.agentId);
  }
}





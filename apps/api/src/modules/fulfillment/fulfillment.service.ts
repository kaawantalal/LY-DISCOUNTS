import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFulfillmentDto, UpdateFulfillmentStatusDto } from './dto/fulfillment.dto';
import { FulfillmentProvider, FulfillmentStatus, OrderStatus } from '@prisma/client';
import axios from 'axios';

@Injectable()
export class FulfillmentService {
  private prestoApiKey: string;
  private prestoBaseUrl: string;

  constructor(private prisma: PrismaService) {
    this.prestoApiKey = process.env.PRESTO_API_KEY;
    this.prestoBaseUrl = process.env.PRESTO_BASE_URL;
  }

  async createFulfillment(createFulfillmentDto: CreateFulfillmentDto) {
    const { orderId, provider = FulfillmentProvider.PRESTO, metadata } = createFulfillmentDto;

    // Get order details
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        user: true,
        merchant: true,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.status !== OrderStatus.PAID) {
      throw new BadRequestException('Order must be paid before fulfillment');
    }

    // Check if fulfillment already exists
    const existingFulfillment = await this.prisma.fulfillment.findFirst({
      where: { orderId },
    });

    if (existingFulfillment) {
      throw new BadRequestException('Fulfillment already exists for this order');
    }

    let providerId: string | null = null;
    let trackingId: string | null = null;
    let eta: Date | null = null;

    if (provider === FulfillmentProvider.PRESTO) {
      const prestoResponse = await this.createPrestoJob(order, metadata);
      providerId = prestoResponse.jobId;
      trackingId = prestoResponse.trackingId;
      eta = prestoResponse.eta;
    }

    // Create fulfillment record
    const fulfillment = await this.prisma.fulfillment.create({
      data: {
        orderId: order.id,
        provider,
        providerId,
        status: FulfillmentStatus.PENDING,
        trackingId,
        eta,
        metadata: {
          ...metadata,
          orderData: {
            id: order.id,
            total: order.total,
            currency: order.currency,
            fulfillment: order.fulfillment,
          },
        },
      },
    });

    // Update order status
    await this.prisma.order.update({
      where: { id: orderId },
      data: {
        status: OrderStatus.PREPARING,
      },
    });

    return {
      fulfillmentId: fulfillment.id,
      trackingId: fulfillment.trackingId,
      eta: fulfillment.eta,
      status: fulfillment.status,
    };
  }

  async handleWebhook(payload: any, signature: string) {
    const webhookSecret = process.env.PRESTO_WEBHOOK_SECRET;
    
    // Verify webhook signature (implement based on Presto's signature verification)
    if (!this.verifyPrestoSignature(payload, signature, webhookSecret)) {
      throw new BadRequestException('Webhook signature verification failed');
    }

    const { jobId, status, trackingId, eta } = payload;

    const fulfillment = await this.prisma.fulfillment.findFirst({
      where: { providerId: jobId },
      include: { order: true },
    });

    if (!fulfillment) {
      console.error(`Fulfillment not found for Presto job: ${jobId}`);
      return { received: true };
    }

    // Map Presto status to our status
    const mappedStatus = this.mapPrestoStatus(status);

    // Update fulfillment
    await this.prisma.fulfillment.update({
      where: { id: fulfillment.id },
      data: {
        status: mappedStatus,
        trackingId: trackingId || fulfillment.trackingId,
        eta: eta ? new Date(eta) : fulfillment.eta,
        metadata: {
          ...fulfillment.metadata,
          prestoWebhook: payload,
        },
      },
    });

    // Update order status based on fulfillment status
    const orderStatus = this.mapFulfillmentToOrderStatus(mappedStatus);
    if (orderStatus) {
      await this.prisma.order.update({
        where: { id: fulfillment.orderId },
        data: { status: orderStatus },
      });
    }

    return { received: true };
  }

  async getTracking(orderId: string) {
    const fulfillment = await this.prisma.fulfillment.findFirst({
      where: { orderId },
      include: { order: true },
    });

    if (!fulfillment) {
      throw new NotFoundException('Fulfillment not found for this order');
    }

    // If using Presto, get real-time tracking
    if (fulfillment.provider === FulfillmentProvider.PRESTO && fulfillment.providerId) {
      try {
        const trackingData = await this.getPrestoTracking(fulfillment.providerId);
        return {
          orderId,
          trackingId: fulfillment.trackingId,
          status: fulfillment.status,
          eta: fulfillment.eta,
          currentLocation: trackingData.currentLocation,
          estimatedDelivery: trackingData.estimatedDelivery,
          updates: trackingData.updates,
        };
      } catch (error) {
        console.error('Failed to fetch Presto tracking:', error);
      }
    }

    return {
      orderId,
      trackingId: fulfillment.trackingId,
      status: fulfillment.status,
      eta: fulfillment.eta,
    };
  }

  async updateFulfillmentStatus(
    fulfillmentId: string,
    updateFulfillmentStatusDto: UpdateFulfillmentStatusDto,
  ) {
    const { status, trackingId, eta, metadata } = updateFulfillmentStatusDto;

    const fulfillment = await this.prisma.fulfillment.findUnique({
      where: { id: fulfillmentId },
      include: { order: true },
    });

    if (!fulfillment) {
      throw new NotFoundException('Fulfillment not found');
    }

    // Update fulfillment
    const updatedFulfillment = await this.prisma.fulfillment.update({
      where: { id: fulfillmentId },
      data: {
        status,
        trackingId: trackingId || fulfillment.trackingId,
        eta: eta ? new Date(eta) : fulfillment.eta,
        metadata: {
          ...fulfillment.metadata,
          ...metadata,
        },
      },
    });

    // Update order status
    const orderStatus = this.mapFulfillmentToOrderStatus(status);
    if (orderStatus) {
      await this.prisma.order.update({
        where: { id: fulfillment.orderId },
        data: { status: orderStatus },
      });
    }

    return updatedFulfillment;
  }

  private async createPrestoJob(order: any, metadata: any) {
    try {
      const response = await axios.post(
        `${this.prestoBaseUrl}/jobs`,
        {
          orderId: order.id,
          customer: {
            name: order.user.phoneE164,
            phone: order.user.phoneE164,
          },
          pickup: {
            address: order.fulfillment.pickupAddress || 'Merchant Location',
            coordinates: order.fulfillment.pickupCoordinates,
          },
          delivery: {
            address: order.fulfillment.deliveryAddress,
            coordinates: order.fulfillment.deliveryCoordinates,
          },
          items: order.items,
          total: order.total.toNumber(),
          currency: order.currency,
          metadata,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.prestoApiKey}`,
            'Content-Type': 'application/json',
          },
        },
      );

      return {
        jobId: response.data.id,
        trackingId: response.data.trackingId,
        eta: response.data.estimatedDelivery ? new Date(response.data.estimatedDelivery) : null,
      };
    } catch (error) {
      console.error('Failed to create Presto job:', error);
      throw new BadRequestException('Failed to create delivery job');
    }
  }

  private async getPrestoTracking(jobId: string) {
    try {
      const response = await axios.get(`${this.prestoBaseUrl}/jobs/${jobId}/tracking`, {
        headers: {
          'Authorization': `Bearer ${this.prestoApiKey}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error('Failed to fetch Presto tracking:', error);
      throw new BadRequestException('Failed to fetch tracking information');
    }
  }

  private verifyPrestoSignature(payload: any, signature: string, secret: string): boolean {
    // Implement Presto signature verification
    // This is a placeholder - implement based on Presto's webhook signature verification
    return true;
  }

  private mapPrestoStatus(prestoStatus: string): FulfillmentStatus {
    const statusMap: Record<string, FulfillmentStatus> = {
      'pending': FulfillmentStatus.PENDING,
      'accepted': FulfillmentStatus.ACCEPTED,
      'picked_up': FulfillmentStatus.OUT_FOR_DELIVERY,
      'in_transit': FulfillmentStatus.OUT_FOR_DELIVERY,
      'delivered': FulfillmentStatus.DELIVERED,
      'failed': FulfillmentStatus.FAILED,
      'cancelled': FulfillmentStatus.CANCELLED,
    };

    return statusMap[prestoStatus] || FulfillmentStatus.PENDING;
  }

  private mapFulfillmentToOrderStatus(fulfillmentStatus: FulfillmentStatus): OrderStatus | null {
    const statusMap: Record<FulfillmentStatus, OrderStatus | null> = {
      [FulfillmentStatus.PENDING]: null,
      [FulfillmentStatus.ACCEPTED]: OrderStatus.PREPARING,
      [FulfillmentStatus.PREPARING]: OrderStatus.PREPARING,
      [FulfillmentStatus.OUT_FOR_DELIVERY]: OrderStatus.OUT_FOR_DELIVERY,
      [FulfillmentStatus.DELIVERED]: OrderStatus.DELIVERED,
      [FulfillmentStatus.FAILED]: null,
      [FulfillmentStatus.CANCELLED]: OrderStatus.CANCELLED,
    };

    return statusMap[fulfillmentStatus];
  }
}

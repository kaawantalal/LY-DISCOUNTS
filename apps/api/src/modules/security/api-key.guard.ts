import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    if (!apiKey) {
      throw new UnauthorizedException('API key required');
    }

    // Find merchant API key
    const merchantApiKey = await this.prisma.merchantApiKey.findUnique({
      where: { key: apiKey },
      include: { merchant: true },
    });

    if (!merchantApiKey || !merchantApiKey.active) {
      throw new UnauthorizedException('Invalid or inactive API key');
    }

    // Check if API key is scoped to specific merchant
    if (merchantApiKey.merchantId) {
      request.merchant = merchantApiKey.merchant;
    }

    request.apiKey = merchantApiKey;
    return true;
  }
}

import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole, MerchantUserRole } from '@ly-discounts/schema';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (!requiredRoles) {
      return true;
    }
    
    const { user } = context.switchToHttp().getRequest();
    
    // Check user role
    if (requiredRoles.includes(user.role)) {
      return true;
    }

    // Check merchant roles
    if (requiredRoles.some(role => role.startsWith('merchant_'))) {
      const merchantUser = await this.prisma.merchantUser.findFirst({
        where: { userId: user.id },
        include: { merchant: true },
      });

      if (!merchantUser) {
        throw new ForbiddenException('User is not associated with any merchant');
      }

      // Map merchant roles to required roles
      const roleMapping: Record<MerchantUserRole, string[]> = {
        [MerchantUserRole.OWNER]: ['merchant_manager', 'merchant_cashier'],
        [MerchantUserRole.MANAGER]: ['merchant_manager', 'merchant_cashier'],
        [MerchantUserRole.STAFF]: ['merchant_cashier'],
      };

      const userMerchantRoles = roleMapping[merchantUser.role] || [];
      
      if (requiredRoles.some(role => userMerchantRoles.includes(role))) {
        // Add merchant context to request
        context.switchToHttp().getRequest().merchant = merchantUser.merchant;
        context.switchToHttp().getRequest().merchantUser = merchantUser;
        return true;
      }
    }

    throw new ForbiddenException('Insufficient permissions');
  }
}


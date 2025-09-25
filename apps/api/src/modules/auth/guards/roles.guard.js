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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolesGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const roles_decorator_1 = require("../decorators/roles.decorator");
const prisma_service_1 = require("../../prisma/prisma.service");
let RolesGuard = class RolesGuard {
    reflector;
    prisma;
    constructor(reflector, prisma) {
        this.reflector = reflector;
        this.prisma = prisma;
    }
    async canActivate(context) {
        const requiredRoles = this.reflector.getAllAndOverride(roles_decorator_1.ROLES_KEY, [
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
                throw new common_1.ForbiddenException('User is not associated with any merchant');
            }
            // Map merchant roles to required roles
            const roleMapping = {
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
        throw new common_1.ForbiddenException('Insufficient permissions');
    }
};
exports.RolesGuard = RolesGuard;
exports.RolesGuard = RolesGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof core_1.Reflector !== "undefined" && core_1.Reflector) === "function" ? _a : Object, prisma_service_1.PrismaService])
], RolesGuard);
//# sourceMappingURL=roles.guard.js.map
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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedemptionsController = void 0;
const common_1 = require("@nestjs/common");
const redemptions_service_1 = require("./redemptions.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const redemption_dto_1 = require("./dto/redemption.dto");
let RedemptionsController = class RedemptionsController {
    redemptionsService;
    constructor(redemptionsService) {
        this.redemptionsService = redemptionsService;
    }
    async createRedemption(offerId, createRedemptionDto, req) {
        createRedemptionDto.offerId = offerId;
        return this.redemptionsService.createRedemption(req.user.id, createRedemptionDto);
    }
    async scanRedemption(scanRedemptionDto, req) {
        return this.redemptionsService.scanRedemption(req.user.id, scanRedemptionDto);
    }
    async confirmRedemption(confirmRedemptionDto, req) {
        return this.redemptionsService.confirmRedemption(req.user.id, confirmRedemptionDto);
    }
    async redeemByCode(manualRedemptionDto, req) {
        return this.redemptionsService.redeemByCode(req.user.id, manualRedemptionDto);
    }
    async getUserRedemptions(page = 1, limit = 20, req) {
        return this.redemptionsService.getUserRedemptions(req.user.id, page, limit);
    }
    async getMerchantRedemptions(page = 1, limit = 20, req) {
        // Get merchant ID from user's merchant association
        const merchantUser = await this.prisma.merchantUser.findFirst({
            where: { userId: req.user.id },
        });
        if (!merchantUser) {
            throw new ForbiddenException('User is not associated with any merchant');
        }
        return this.redemptionsService.getMerchantRedemptions(merchantUser.merchantId, page, limit);
    }
};
exports.RedemptionsController = RedemptionsController;
__decorate([
    (0, common_1.Post)('offers/:offerId/redeem'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('offerId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, redemption_dto_1.CreateRedemptionDto, Object]),
    __metadata("design:returntype", Promise)
], RedemptionsController.prototype, "createRedemption", null);
__decorate([
    (0, common_1.Post)('scan'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('merchant_cashier', 'merchant_manager', 'admin'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [redemption_dto_1.ScanRedemptionDto, Object]),
    __metadata("design:returntype", Promise)
], RedemptionsController.prototype, "scanRedemption", null);
__decorate([
    (0, common_1.Post)('confirm'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('merchant_cashier', 'merchant_manager', 'admin'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [redemption_dto_1.ConfirmRedemptionDto, Object]),
    __metadata("design:returntype", Promise)
], RedemptionsController.prototype, "confirmRedemption", null);
__decorate([
    (0, common_1.Post)('redeem-code'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('merchant_cashier', 'merchant_manager', 'admin'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [redemption_dto_1.ManualRedemptionDto, Object]),
    __metadata("design:returntype", Promise)
], RedemptionsController.prototype, "redeemByCode", null);
__decorate([
    (0, common_1.Get)('my-redemptions'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object]),
    __metadata("design:returntype", Promise)
], RedemptionsController.prototype, "getUserRedemptions", null);
__decorate([
    (0, common_1.Get)('merchant'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('merchant_manager', 'admin'),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object]),
    __metadata("design:returntype", Promise)
], RedemptionsController.prototype, "getMerchantRedemptions", null);
exports.RedemptionsController = RedemptionsController = __decorate([
    (0, common_1.Controller)('redemptions'),
    __metadata("design:paramtypes", [redemptions_service_1.RedemptionsService])
], RedemptionsController);
//# sourceMappingURL=redemptions.controller.js.map
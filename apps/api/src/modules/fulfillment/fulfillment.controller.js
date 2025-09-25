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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FulfillmentController = void 0;
const common_1 = require("@nestjs/common");
const fulfillment_service_1 = require("./fulfillment.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const webhook_signature_guard_1 = require("../security/webhook-signature.guard");
const fulfillment_dto_1 = require("./dto/fulfillment.dto");
let FulfillmentController = class FulfillmentController {
    fulfillmentService;
    constructor(fulfillmentService) {
        this.fulfillmentService = fulfillmentService;
    }
    async createFulfillment(orderId, createFulfillmentDto) {
        createFulfillmentDto.orderId = orderId;
        return this.fulfillmentService.createFulfillment(createFulfillmentDto);
    }
    async handlePrestoWebhook(req, signature) {
        return this.fulfillmentService.handleWebhook(req.rawBody, signature);
    }
    async getTracking(orderId) {
        return this.fulfillmentService.getTracking(orderId);
    }
    async updateFulfillmentStatus(id, updateFulfillmentStatusDto) {
        return this.fulfillmentService.updateFulfillmentStatus(id, updateFulfillmentStatusDto);
    }
};
exports.FulfillmentController = FulfillmentController;
__decorate([
    (0, common_1.Post)('orders/:orderId/fulfillment'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('merchant', 'admin'),
    __param(0, (0, common_1.Param)('orderId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, fulfillment_dto_1.CreateFulfillmentDto]),
    __metadata("design:returntype", Promise)
], FulfillmentController.prototype, "createFulfillment", null);
__decorate([
    (0, common_1.Post)('webhooks/presto'),
    (0, common_1.UseGuards)(webhook_signature_guard_1.WebhookSignatureGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Headers)('x-presto-signature')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_a = typeof common_1.RawBodyRequest !== "undefined" && common_1.RawBodyRequest) === "function" ? _a : Object, String]),
    __metadata("design:returntype", Promise)
], FulfillmentController.prototype, "handlePrestoWebhook", null);
__decorate([
    (0, common_1.Get)('orders/:orderId/tracking'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('orderId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FulfillmentController.prototype, "getTracking", null);
__decorate([
    (0, common_1.Post)('fulfillments/:id/status'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('merchant', 'admin'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, fulfillment_dto_1.UpdateFulfillmentStatusDto]),
    __metadata("design:returntype", Promise)
], FulfillmentController.prototype, "updateFulfillmentStatus", null);
exports.FulfillmentController = FulfillmentController = __decorate([
    (0, common_1.Controller)('fulfillment'),
    __metadata("design:paramtypes", [fulfillment_service_1.FulfillmentService])
], FulfillmentController);
//# sourceMappingURL=fulfillment.controller.js.map
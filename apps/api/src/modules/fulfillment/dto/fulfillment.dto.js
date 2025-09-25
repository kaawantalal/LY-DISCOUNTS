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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFulfillmentStatusDto = exports.WebhookFulfillmentDto = exports.CreateFulfillmentDto = void 0;
const class_validator_1 = require("class-validator");
const client_1 = require("@prisma/client");
class CreateFulfillmentDto {
    orderId;
    provider = client_1.FulfillmentProvider.PRESTO;
    metadata;
}
exports.CreateFulfillmentDto = CreateFulfillmentDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateFulfillmentDto.prototype, "orderId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.FulfillmentProvider),
    __metadata("design:type", String)
], CreateFulfillmentDto.prototype, "provider", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateFulfillmentDto.prototype, "metadata", void 0);
class WebhookFulfillmentDto {
    id;
    status;
    trackingId;
    eta;
    metadata;
}
exports.WebhookFulfillmentDto = WebhookFulfillmentDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WebhookFulfillmentDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WebhookFulfillmentDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WebhookFulfillmentDto.prototype, "trackingId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], WebhookFulfillmentDto.prototype, "eta", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], WebhookFulfillmentDto.prototype, "metadata", void 0);
class UpdateFulfillmentStatusDto {
    status;
    trackingId;
    eta;
    metadata;
}
exports.UpdateFulfillmentStatusDto = UpdateFulfillmentStatusDto;
__decorate([
    (0, class_validator_1.IsEnum)(client_1.FulfillmentStatus),
    __metadata("design:type", String)
], UpdateFulfillmentStatusDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateFulfillmentStatusDto.prototype, "trackingId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateFulfillmentStatusDto.prototype, "eta", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], UpdateFulfillmentStatusDto.prototype, "metadata", void 0);
//# sourceMappingURL=fulfillment.dto.js.map
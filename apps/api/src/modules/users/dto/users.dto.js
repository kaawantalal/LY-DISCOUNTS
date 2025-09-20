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
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserStatsDto = exports.UserResponseDto = exports.UpdateUserDto = exports.CreateUserDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const schema_1 = require("@ly-discounts/schema");
class CreateUserDto {
    phoneE164;
    email;
    locale;
    role;
    deviceHash;
}
exports.CreateUserDto = CreateUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Phone number in E164 format',
        example: '+218911234567',
    }),
    (0, class_validator_1.IsPhoneNumber)(null, { message: 'Invalid phone number format' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "phoneE164", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address',
        example: 'user@example.com',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)({}, { message: 'Invalid email format' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User locale',
        example: 'ar',
        enum: ['ar', 'en'],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['ar', 'en'], { message: 'Locale must be either ar or en' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "locale", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User role',
        example: 'USER',
        enum: schema_1.UserRole,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(schema_1.UserRole, { message: 'Invalid user role' }),
    __metadata("design:type", typeof (_a = typeof schema_1.UserRole !== "undefined" && schema_1.UserRole) === "function" ? _a : Object)
], CreateUserDto.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Device fingerprint hash',
        example: 'abc123def456...',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(32, 128, { message: 'Device hash must be between 32 and 128 characters' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "deviceHash", void 0);
class UpdateUserDto extends (0, swagger_1.PartialType)(CreateUserDto) {
    email;
    locale;
}
exports.UpdateUserDto = UpdateUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address',
        example: 'user@example.com',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)({}, { message: 'Invalid email format' }),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User locale',
        example: 'ar',
        enum: ['ar', 'en'],
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['ar', 'en'], { message: 'Locale must be either ar or en' }),
    __metadata("design:type", String)
], UpdateUserDto.prototype, "locale", void 0);
class UserResponseDto {
    id;
    phoneE164;
    email;
    locale;
    role;
    createdAt;
    updatedAt;
}
exports.UserResponseDto = UserResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User ID' }),
    __metadata("design:type", String)
], UserResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Phone number in E164 format' }),
    __metadata("design:type", String)
], UserResponseDto.prototype, "phoneE164", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Email address', required: false }),
    __metadata("design:type", String)
], UserResponseDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User locale' }),
    __metadata("design:type", String)
], UserResponseDto.prototype, "locale", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User role', enum: schema_1.UserRole }),
    __metadata("design:type", typeof (_b = typeof schema_1.UserRole !== "undefined" && schema_1.UserRole) === "function" ? _b : Object)
], UserResponseDto.prototype, "role", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Creation timestamp' }),
    __metadata("design:type", Date)
], UserResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last update timestamp' }),
    __metadata("design:type", Date)
], UserResponseDto.prototype, "updatedAt", void 0);
class UserStatsDto {
    user;
    stats;
}
exports.UserStatsDto = UserStatsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: UserResponseDto }),
    __metadata("design:type", UserResponseDto)
], UserStatsDto.prototype, "user", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User statistics',
        type: 'object',
        properties: {
            totalRedemptions: { type: 'number' },
            totalFavorites: { type: 'number' },
            totalFollows: { type: 'number' },
        },
    }),
    __metadata("design:type", Object)
], UserStatsDto.prototype, "stats", void 0);
//# sourceMappingURL=users.dto.js.map
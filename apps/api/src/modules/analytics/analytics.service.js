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
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const merchant_analytics_service_1 = require("./merchant-analytics.service");
const user_analytics_service_1 = require("./user-analytics.service");
let AnalyticsService = class AnalyticsService {
    merchantAnalyticsService;
    userAnalyticsService;
    constructor(merchantAnalyticsService, userAnalyticsService) {
        this.merchantAnalyticsService = merchantAnalyticsService;
        this.userAnalyticsService = userAnalyticsService;
    }
    async getMerchantAnalytics(merchantId, period = '30d') {
        return this.merchantAnalyticsService.getMerchantDashboard(merchantId, period);
    }
    async getUserAnalytics(userId) {
        return this.userAnalyticsService.getUserDashboard(userId);
    }
    async getSystemAnalytics(period = '30d') {
        // System-wide analytics for admin dashboard
        return {
            totalUsers: 0, // TODO: Implement
            totalMerchants: 0, // TODO: Implement
            totalOrders: 0, // TODO: Implement
            totalRevenue: 0, // TODO: Implement
            activeOffers: 0, // TODO: Implement
        };
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [merchant_analytics_service_1.MerchantAnalyticsService,
        user_analytics_service_1.UserAnalyticsService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map
import { AxiosRequestConfig } from 'axios';
export interface ApiClientConfig {
    baseURL: string;
    apiKey?: string;
    timeout?: number;
}
export declare class ApiClient {
    private client;
    constructor(config: ApiClientConfig);
    private getAuthToken;
    private clearAuthToken;
    setAuthToken(token: string): void;
    get<T>(url: string, config?: AxiosRequestConfig): Promise<T>;
    post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>;
    put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>;
    patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>;
    delete<T>(url: string, config?: AxiosRequestConfig): Promise<T>;
}
//# sourceMappingURL=client.d.ts.map
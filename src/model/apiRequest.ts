import { Method, AxiosRequestConfig } from 'axios';

export interface ApiRequest<TResponse, TBody = unknown> {
    endpoint: string,
    method: Method,
    params?: Record<string, any>,
    data?: TBody,
    headers?: AxiosRequestConfig['headers'];
}
import { ApiRequest } from '../model/apiRequest';
import axios, { AxiosInstance, AxiosError,  AxiosResponse, } from 'axios';

const BASE_URL = 'https://api.example.com';

export class ApiService {
  private static instance: ApiService;
  private axiosClient: AxiosInstance;

  constructor() {
    this.axiosClient = axios.create({
      baseURL: BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.init();
  }

  private init() {
    this.axiosClient.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error: AxiosError) => {
        console.error('API request failed:', error);
        return Promise.reject(error);
      },
    );
  }

  static getInstance() {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  async request<TResponse, TBody = unknown>(
    config: ApiRequest<TResponse, TBody>,
  ): Promise<TResponse> {
    const response = await this.axiosClient.request<TResponse>({
      url: config.endpoint,
      method: config.method,
      params: config.params,
      data: config.data,
      headers: config.headers,
    });

    return response.data;
  }
}

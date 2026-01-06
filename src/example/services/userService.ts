import { apiService } from './api';
import { User, ApiResponse, PaginatedResponse } from '../types';

export const userService = {
  getUsers: async (): Promise<User[]> => {
    const response = await apiService.get<ApiResponse<User[]>>('/users');
    return response.data;
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await apiService.get<ApiResponse<User>>(`/users/${id}`);
    return response.data;
  },

  createUser: async (user: Omit<User, 'id'>): Promise<User> => {
    const response = await apiService.post<ApiResponse<User>>('/users', user);
    return response.data;
  },

  updateUser: async (id: string, user: Partial<User>): Promise<User> => {
    const response = await apiService.put<ApiResponse<User>>(`/users/${id}`, user);
    return response.data;
  },

  deleteUser: async (id: string): Promise<void> => {
    await apiService.delete(`/users/${id}`);
  },
};


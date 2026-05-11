import { ApiService } from './api'
import { Category } from '../model/category'

export const categoryService = {
    getCategories: async(): Promise<Category[]> => {
        return await ApiService.getInstance().request<Category[]>({
            endpoint: '/categories', 
            method: 'GET'
        })
    }
}
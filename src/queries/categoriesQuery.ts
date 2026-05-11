import { useQuery} from "@tanstack/react-query";
import { categoryService } from "../services";

export const categoryKeys = {
    all: ['categories'] as const
}

export const useCategories = () => {
    return useQuery({
        queryKey: categoryKeys.all,
        queryFn: categoryService.getCategories,
    })
}
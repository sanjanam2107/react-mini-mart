//react query hooks to fetch data from API with caching and state management
import { useQuery } from '@tanstack/react-query';//hook that fetches, caches and updates data
import { fetchProducts, fetchProductById, fetchCategories } from './fetchers';

//hook to get products, optionally by category
export function useProducts(category?: string) {
    return useQuery({
        queryKey: ['products', category], //unique key for caching
        queryFn: () => fetchProducts(category), //fetcher function
    });
}
//hook to get single product by id
export function useProduct(id: number) {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => fetchProductById(id),
    });
}
//hook to get product categories
export function useCategories() {
    return useQuery({
        queryKey: ['categories'],
        queryFn: fetchCategories,
    });
}
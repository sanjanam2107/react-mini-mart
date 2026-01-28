//pure javascript functions to fetch data from the API

const BASE_URL = 'https://fakestoreapi.com/products';

//fetch all products or by category
export async function fetchProducts(category?: string) {
    const url = category ? `${BASE_URL}/category/${category}` : BASE_URL;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
}

//fetch single product by id
export async function fetchProductById(id: number) {
    const response = await fetch(`${BASE_URL}/${id}`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
}

//fetch product categories
export async function fetchCategories() {
    const response = await fetch(`${BASE_URL}/categories`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
}
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
// import {useCart} from "./useCart";
import './Home.css';
import type { Product } from "../types/product";
import ProductCard from "./ProductCard";
import ErrorPage from "../ErrorPage";

function Home() {
    
    const [products, setProducts] = useState<Product[]>([])
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [searchParams] = useSearchParams();
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    // const { addToCart, incrementCount,decrementCount,isInCart,getProductCount } = useCart();
    useEffect(() => {
        // console.log("categoryyy",searchParams.get('category'));
        const fetchProducts = async () => {
            setLoading(true)
            try {
            const category = searchParams.get('category');// Get category from URL query params
            const url = category ? `https://fakestoreapi.com/products/category/${category}` : 'https://fakestoreapi.com/products';
            const response = await fetch(url)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json()
            console.log("data", data)
            setProducts(data)
            setError(null); // Clear any previous errors
        }
        catch (error) {
            setError(error instanceof Error ? error.message : 'Unknown error occurred');
            console.error('Error fetching products:', error);
        }
        finally {
            setLoading(false);  
        }
    }
    fetchProducts()
    }, [searchParams]) // Re-fetch products when the category in URL changes
    //to filter products based on search term
    useEffect(() => {
        console.log('Filtering products with search term:', searchTerm);
        if (searchTerm.trim() === '') {
            setFilteredProducts(products); // If search term is empty, do nothing
            return;
        }
        const fProducts = products.filter(product =>
            product.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredProducts(fProducts);
    }, [searchTerm, products]);

    if (loading) {
        return <div className="loading">Loading products...</div>
    }
    if (error) {
        return <ErrorPage error={error} />;
    }
    
    
    return (
        <div>
            <div className="header-container">
            <h2>Welcome to the React Mini Mart!</h2>
            <div className="search-bar">
                <input 
                    type="text" 
                    placeholder="Search products..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                {searchTerm && (<button className="btn clear-btn" onClick={() => setSearchTerm('')}>x</button>
                )}
                </div>
            </div>
            {filteredProducts.length === 0 ? (
                <div className="no-results">No products found for {searchTerm}</div>
            ): (
            <div className="product-grid">
                {filteredProducts.map((product)=>( //map through products array to create ProductCard for each product
                    <ProductCard key={product.id} product={product} />//key is unique identifier for each product so react can track them efficiently and udpate only changed items

                ))}
            </div>
            )}
        </div>
    )
}

export default Home;
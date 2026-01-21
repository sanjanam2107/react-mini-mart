import { useState, useEffect } from "react";
import { useNavigate,useSearchParams } from "react-router-dom";
import {useCart} from "./useCart";
import './Home.css';
type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

function Home() {
    const navigate = useNavigate();
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [searchParams] = useSearchParams();
    const { addToCart, incrementCount,decrementCount,isInCart,getProductCount } = useCart();
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true)
            const category = searchParams.get('category');// Get category from URL query params
            const url = category ? `https://fakestoreapi.com/products/category/${category}` : 'https://fakestoreapi.com/products';
            const response = await fetch(url)
            const data = await response.json()
            console.log(data)
            setProducts(data)
            setLoading(false)
        }
        fetchProducts()
    }, [searchParams]) // Re-fetch products when the category in URL changes
    if (loading) {
        return <div>Loading products...</div>
    }
    return (
        <div>
            <h2>Welcome to the React Mini Mart!</h2>
            <div className="product-grid">
                {products.map((product)=>(
                    <div key={product.id} className="product-card">
                        <img src={product.image} alt={product.title} className="product-image"/>
                        <h3 className="product-title">{product.title}</h3>
                        <p className="product-price">${product.price}</p>
                        <button onClick={() => navigate(`/product/${product.id}`)}>View Details</button>
                        {isInCart(product.id) ? (
                            <div className="quantity-controls">
                                <button onClick={() => decrementCount(product.id)}>-</button>
                                <span>{getProductCount(product.id)}</span>
                                <button onClick={() => incrementCount(product.id)}>+</button>
                            </div>
                        ) : (
                            <button onClick={() => addToCart({id: product.id, count: 1})}>Add to Cart</button>
                        )}
                        
                    </div>

                ))}
            </div>
        </div>
    )
}

export default Home;
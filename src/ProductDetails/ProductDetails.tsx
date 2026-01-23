import { useState,useEffect} from "react";
import { useParams,useNavigate } from "react-router-dom";
import './ProductDetails.css';
import {useCart} from "../useCart";
import type { Product } from "../types/product";
import StarRating from "../StarRating/StarRating";

function ProductDetails() {
    const {id} = useParams(); // Get the product ID from the URL parameters
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const { addToCart,incrementCount,decrementCount,isInCart,getProductCount } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            const response = await fetch(`https://fakestoreapi.com/products/${id}`);
            const data = await response.json();
            console.log(data);
            setProduct(data);
            setLoading(false);
        }
        fetchProduct();
},[id]);

    if (loading) {
        return <div>Loading product details...</div>;
    }
    if (!product) {
  return <div>Product not found</div>;
}

    return (
        <div className="product-details">
            <button className="btn back-button" onClick={()=>navigate(-1)}>Back to Home</button>
            <div className="details-container">
                <img src={product.image} alt={product.title} className="details-image"/>
                <div className="details-info">
                    <h2 className="details-title">{product.title}</h2>
                    <p className="details-category"><strong>Category:</strong> {product.category}</p>
                    <p className="details-description">{product.description}</p>
                    <p className="details-price"><strong>Price:</strong> ${product.price}</p>
                    <StarRating rate={product.rating.rate} count={product.rating.count} />
                    
                    {isInCart(product.id) ? (
                        <div className="quantity-controls">
                            <button className="btn" onClick={() => decrementCount(product.id)}>-</button>
                            <span>{getProductCount(product.id)}</span>
                            <button className="btn" onClick={() => incrementCount(product.id)}>+</button>
                        </div>
                    ) : (
                        <button className="btn" onClick={() => addToCart({id: product.id, count: 0})}>Add to Cart</button>
                    )}
                </div>


            </div>

        </div>
    )
}
export default ProductDetails;
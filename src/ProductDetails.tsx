import { useState,useEffect} from "react";
import { useParams,useNavigate } from "react-router-dom";
import './ProductDetails.css';
import {useCart} from "./useCart";
type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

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
            <button className="back-button" onClick={()=>navigate(-1)}>Back to Home</button>
            <div className="details-container">
                <img src={product.image} alt={product.title} className="details-image"/>
                <div className="details-info">
                    <h2 className="details-title">{product.title}</h2>
                    <p className="details-category"><strong>Category:</strong> {product.category}</p>
                    <p className="details-description">{product.description}</p>
                    <p className="details-price"><strong>Price:</strong> ${product.price}</p>
                    
                    {isInCart(product.id) ? (
                        <div className="quantity-controls">
                            <button onClick={() => decrementCount(product.id)}>-</button>
                            <span>{getProductCount(product.id)}</span>
                            <button onClick={() => incrementCount(product.id)}>+</button>
                        </div>
                    ) : (
                        <button className="details-add-to-cart" onClick={() => addToCart({id: product.id, count: 1})}>Add to Cart</button>
                    )}
                </div>


            </div>

        </div>
    )
}
export default ProductDetails;
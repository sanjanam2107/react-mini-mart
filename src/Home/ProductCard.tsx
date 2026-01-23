import type { Product } from "../types/product"; 
import {useCart} from "../useCart"; 
import {useNavigate} from "react-router-dom"; 
import StarRating from "../StarRating/StarRating";

function ProductCard({product}: {product: Product}) {
    const navigate = useNavigate();
    const { addToCart, incrementCount,decrementCount,isInCart,getProductCount } = useCart();
    return <div onClick={() => navigate(`/product/${product.id}`)} className="product-card">
                        <img src={product.image} alt={product.title} className="product-image"/>
                        <h3 className="product-title">{product.title}</h3>
                        <p className="product-price">${product.price}</p>
                        <StarRating rate={product.rating.rate} count={product.rating.count} />
                        {/* <button className="btn" onClick={(e) => {
                            e.stopPropagation();// Prevent the card's onClick from firing
                            navigate(`/product/${product.id}`)
                        }}>View Details</button> */}
                        {isInCart(product.id) ? (
                            <div className="quantity-controls">
                                <button className="btn" onClick={(e) => {
                                    e.stopPropagation();
                                    decrementCount(product.id);
                                }}>-</button>
                                <span>{getProductCount(product.id)}</span>
                                <button className="btn" onClick={(e) => {
                                    e.stopPropagation();
                                    incrementCount(product.id);
                                }}>+</button>
                            </div>
                        ) : (
                            <button className="btn" onClick={(e) => {
                                e.stopPropagation();// Prevent the card's onClick from firing
                                addToCart({id: product.id, count: 0})
                            }}>Add to Cart</button>
                        )}
                        
                    </div>;
}

export default ProductCard;

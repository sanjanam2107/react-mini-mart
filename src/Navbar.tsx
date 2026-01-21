import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./useCart";
import './Navbar.css';
function Navbar() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const { getTotalCount } = useCart();
    useEffect(() => {
        const fetchCategories = async () => {
            const response = await fetch('https://fakestoreapi.com/products/categories');
            const data = await response.json();
            setCategories(data);
        }
        fetchCategories();
    },[]);
    return (
        <nav className="navbar">
            <h1 onClick={() => navigate('/')} style={{cursor: 'pointer'}}>React Mini Mart</h1>

            <div className="category-buttons">
                <button onClick={() => navigate('/')}>All</button>
                {categories.map((category: string) => (
                    <button key={category} onClick={() => navigate(`/?category=${category}`)}> 
                        {category}
                    </button>
                ))}

            </div>
            <div className="cart-counter">
                Cart: {getTotalCount()}
            </div>

        </nav>
    )
}
export default Navbar;
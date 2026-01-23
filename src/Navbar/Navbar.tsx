import { useState,useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../useCart";
import './Navbar.css';
function Navbar() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const { getTotalCount } = useCart();
    const [searchParams] = useSearchParams();
    const selectedCategory = searchParams.get('category') || 'All'; // Get selected category from URL or default to 'All', || means if null then use 'All'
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

            <div className="categories">
                <button className={`btn ${selectedCategory === 'All' ? 'active' : ''}`} onClick={() => navigate('/')}>All</button>
                {categories.map((category: string) => (
                    <button key={category} className={`btn ${selectedCategory === category ? 'active' : ''}`} onClick={() => navigate(`/?category=${category}`)}> 
                        {category}
                    </button>
                ))}

            </div>
            <div className="cart-counter btn">
                Cart: {getTotalCount()}
            </div>

        </nav>
    )
}
export default Navbar;
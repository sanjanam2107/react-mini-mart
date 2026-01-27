import { useState,useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../useCart";
//import './Navbar.css';
import Button from "@mui/material/Button";
import { Box, AppBar,Container, Typography, Toolbar, Badge } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';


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
        <AppBar position="sticky" color="default" elevation={2} > {/* elevation adds shadow effect */}
        <Container maxWidth="xl">
            <Toolbar disableGutters sx={{
                display: "flex",
                justifyContent: 'space-between',
                flexWrap: 'wrap',
            }}>
                <Typography variant="h6" onClick={() => navigate('/')} sx={{cursor: 'pointer'}}>React Mini Mart</Typography>
                <Box sx={{
                    display: 'flex',
                    gap:1,
                    flexWrap:"wrap",
                    justifyContent: 'center', //justifycontent center to center the buttons along main axis

                }}>
                    <Button variant={selectedCategory === 'All' ? 'contained' : 'text'} 
                    size="small"
                    sx={{textTransform: 'capitalize'}}
                    onClick={() => navigate('/')}>All</Button>
                    {categories.map((category: string) => (
                        <Button 
                            key={category} 
                            variant={selectedCategory === category ? 'contained' : 'text'} 
                            size="small"
                            sx={{textTransform: 'capitalize'}}
                            onClick={() => navigate(`/?category=${category}`)}
                        >
                            {category}
                        </Button>
                    ))}

                    



                </Box>
                {/*Cart Button*/}
                <Badge badgeContent={getTotalCount()} 
                color="primary">
                    <ShoppingCartIcon />
                </Badge>
            </Toolbar>
        </Container>
        </AppBar>
    )
}
export default Navbar;
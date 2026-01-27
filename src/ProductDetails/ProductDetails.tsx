import { useState,useEffect} from "react";
import { useParams,useNavigate } from "react-router-dom";
//import './ProductDetails.css';
import {useCart} from "../useCart";
import type { Product } from "../types/product";
import StarRating from "../StarRating/StarRating";
import { Button,Box,Container, Typography, CircularProgress, Paper, Chip } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';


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
        return (
            <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', height:'80vh'}}>
                <CircularProgress size={60} />
            </Box>
        )
    }
    if (!product) {
  return (
    <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', height:'80vh', textAlign:'center'}}>
        <Typography variant="h5" color="error">Product not found.</Typography>
        <Button variant="outlined" onClick={()=>navigate('/')}
        sx = {{mt:2}}
        >
            Back to Home
        </Button>
    </Box>
  );
}

    return (
        <Container maxWidth = "xl"> {/* Large container for better spacing on larger screens */}
        {/* Back Button */}
        <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mt: 2, mb: 2 }}>
            Back to Home
        </Button>
        {/* Product Details Section */}
        <Paper elevation={2} sx={{p:4}}> {/* Paper component for a card-like appearance */}
            <Box sx={{
                display: "grid",
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, // Single column on small screens, two columns on medium and larger screens
                gap: {xs: 2, sm: 4}, // Gap between items
            }}>
                {/* Product Image */}
                <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', backgroundColor:'#f5f5f5', p:{xs:2, md:4}}}>
                    <Box component="img" 
                        src={product.image} 
                        alt={product.title} 
                        sx={{maxWidth:'100%', maxHeight:{xs:250,sm:350}, objectFit:'contain'}}       
                    />
                </Box>
                {/* Product Info */}
                <Box sx={{display:'flex', flexDirection: 'column',gap:{xs:1.5, md:2}}}>
                    <Typography variant="h4" component="h1" sx={{fontSize: {xs: '1.5rem', sm: '2rem', md: '2.125rem'}}}>{product.title}</Typography>
                    {/* Category Chip */}
                    <Chip label={product.category}
                    color="primary" sx={{ fontWeight: 700, textTransform: "uppercase", width: 'fit-content' }} />
                    {/* Star Rating */}
                    <StarRating rate={product.rating.rate} count={product.rating.count}/>
                    {/* Price */}
                    <Typography variant="h5" color="primary" sx={{fontSize: {xs: '1.25rem', sm: '1.5rem', md: '1.75rem'}}}>${product.price}</Typography>
                    {/* Description */}
                    <Typography variant="body1" sx={{flexGrow:1}}>{product.description}</Typography> {/* flexgrow button on this makes description take up remaining space */}

                    {/* Add to Cart Button or Quantity Controls */}
                    <Box sx={{mt:2}}>
                    {isInCart(product.id) ? (
                        <Box sx={{
                            display:"flex",alignItems:"center",
                            gap: 2
                        }}>
                            <Button variant="outlined" size="large" onClick={() => decrementCount(product.id)}>-</Button>
                            <Typography variant="h6" fontWeight={600}>{getProductCount(product.id)}</Typography>
                            <Button variant="outlined" size="large" onClick={() => incrementCount(product.id)}>+</Button>
                        </Box>
                    ) : (
                        <Button variant="contained" size="large" onClick={() => addToCart({id: product.id, count: 0})}>
                            Add to Cart
                        </Button>
                    )}
                    </Box>


            </Box>
            </Box>

        </Paper>

        </Container>
        
    )
}
export default ProductDetails;
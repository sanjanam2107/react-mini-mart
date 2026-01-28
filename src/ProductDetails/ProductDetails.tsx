
import { useParams,useNavigate } from "react-router-dom";
//import './ProductDetails.css';
import {useCart} from "../useCart";

import StarRating from "../StarRating/StarRating";
import { Button,Box,Container, Typography, CircularProgress, Paper, Chip } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useProduct } from "../api/queries";
import ErrorPage from "../ErrorPage";


function ProductDetails() {
    const {id} = useParams(); // Get the product ID from the URL parameters
    const navigate = useNavigate();
    const { addToCart,incrementCount,decrementCount,isInCart,getProductCount } = useCart();

    const {data,isLoading,error} = useProduct(Number(id)); // Fetch all products

    if (isLoading) {
        return (
            <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', height:'80vh'}}>
                <CircularProgress size={60} />
            </Box>
        )
    }
    if (!data) {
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
    if (error) {
        return (
            <ErrorPage error={error.message} />
        )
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
                        src={data.image} 
                        alt={data.title} 
                        sx={{maxWidth:'100%', maxHeight:{xs:250,sm:350}, objectFit:'contain'}}       
                    />
                </Box>
                {/* Product Info */}
                <Box sx={{display:'flex', flexDirection: 'column',gap:{xs:1.5, md:2}}}>
                    <Typography variant="h4" component="h1" sx={{fontSize: {xs: '1.5rem', sm: '2rem', md: '2.125rem'}}}>{data.title}</Typography>
                    {/* Category Chip */}
                    <Chip label={data.category}
                    color="primary" sx={{ fontWeight: 700, textTransform: "uppercase", width: 'fit-content' }} />
                    {/* Star Rating */}
                    <StarRating rate={data.rating.rate} count={data.rating.count}/>
                    {/* Price */}
                    <Typography variant="h5" color="primary" sx={{fontSize: {xs: '1.25rem', sm: '1.5rem', md: '1.75rem'}}}>${data.price}</Typography>
                    {/* Description */}
                    <Typography variant="body1" sx={{flexGrow:1}}>{data.description}</Typography> {/* flexgrow button on this makes description take up remaining space */}

                    {/* Add to Cart Button or Quantity Controls */}
                    <Box sx={{mt:2}}>
                    {isInCart(data.id) ? (
                        <Box sx={{
                            display:"flex",alignItems:"center",
                            gap: 2
                        }}>
                            <Button variant="outlined" size="large" onClick={() => decrementCount(data.id)}>-</Button>
                            <Typography variant="h6" fontWeight={600}>{getProductCount(data.id)}</Typography>
                            <Button variant="outlined" size="large" onClick={() => incrementCount(data.id)}>+</Button>
                        </Box>
                    ) : (
                        <Button variant="contained" size="large" onClick={() => addToCart({id: data.id, count: 0})}>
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
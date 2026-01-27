import type { Product } from "../types/product"; 
import {useCart} from "../useCart"; 
import {useNavigate} from "react-router-dom"; 
import StarRating from "../StarRating/StarRating";
import { Button } from "@mui/material";
import {Card, CardContent, CardMedia, Typography,Box} from "@mui/material";

function ProductCard({product}: {product: Product}) {
    const navigate = useNavigate();
    const { addToCart, incrementCount,decrementCount,isInCart,getProductCount } = useCart();
    return <Card onClick={() => navigate(`/product/${product.id}`)}
                    sx={{
                        cursor:'pointer',
                        height:'100%',
                        display:'flex',
                        flexDirection:'column',
                        '&:hover': {
                            boxShadow:6,
                            transform:'translateY(-4px)',
                            transition:'all 0.3s ease',
                        },
                    }}>
                        <CardMedia
                            component="img"
                            image={product.image}
                            alt={product.title}
                            sx={{height: 200, objectFit: 'contain', padding:2, backgroundColor:'#f5f5f5'}} //objectFit contain means image will be scaled to fit within the container without cropping
                        />
                        {/* Using CardContent to wrap the content of the card */}
                        <CardContent sx={{flexGrow:1, display:'flex', flexDirection:'column', gap: 1}}> {/* flexGrow 1 makes this content take up remaining space*/}
                            <Typography variant="h6" component="h3"
                                sx={{mb:0, overflow:'hidden', textOverflow:'ellipsis', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical'}}
                            >
                                {product.title}
                            </Typography>
                            <Typography variant="h6" color="text.primary" sx={{mb:0}}>
                                ${product.price}
                            </Typography>
                            <Box sx={{display:"flex", alignItems: "center"}}>
                            <StarRating rate={product.rating.rate} count={product.rating.count} />
                            </Box>
                            {isInCart(product.id) ? (
                                <Box sx={{display:'flex', alignItems:'center', mt:0}} onClick={(e) => {
                                    e.stopPropagation();
                                }}>
                                    <Button variant="outlined" size="small" onClick={() => decrementCount(product.id)} sx={{mr:1}}>-</Button>
                                    <Typography variant="body1" fontWeight={600}>{getProductCount(product.id)} </Typography>
                                    <Button variant="outlined" size="small" onClick={() => incrementCount(product.id)} sx={{ml:1}}>+</Button>
                                </Box>
                            ) : (
                                <Button variant="contained" fullWidth sx={{mt:0}} onClick={(e) => {
                                    e.stopPropagation();// Prevent the card's onClick from firing
                                    addToCart({id: product.id, count: 0})
                                }}>Add to Cart</Button>
                            )}
                        </CardContent>
                              
                        
                    </Card>;
}

export default ProductCard;

import { useState} from "react";
import { useSearchParams } from "react-router-dom";
// import {useCart} from "./useCart";
//import './Home.css';
import { Box, CircularProgress,Container,Typography,TextField,InputAdornment,IconButton } from "@mui/material";
import type { Product } from "../types/product";
import ProductCard from "./ProductCard";
import ErrorPage from "../ErrorPage";
import { Clear } from "@mui/icons-material";
import { useProducts } from "../api/queries";





function Home() {
    
    
    const [searchParams] = useSearchParams();
    
    const [searchTerm, setSearchTerm] = useState('');
    const category = searchParams.get('category');
    
    
    const {data = [], isLoading, error} = useProducts(category || undefined); // || means either category or undefined if category is null
    const filteredData = data.filter((product: Product) => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    

    if (isLoading) {
        return (<Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh"}}>
            <CircularProgress size={60} />
            </Box>)
    }
    if (error) {
        return <ErrorPage error={error.message} />;
    }
    
    
    return (
        <Container maxWidth="xl"> {/* xl means extra large container that adapts to screen size */}
            {/* Header Section */}
            <Box sx={{display: "flex", justifyContent: "space-between", flexWrap: "wrap", mb: 3, mt: 2}}>
            <Typography variant="h4">Welcome to the React Mini Mart!</Typography>
            {/* <Button variant="text">Text</Button> */}
            <TextField 
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                size="small"
                sx={{ minWidth: { xs: '50%', sm: 300 } }} // Responsive width which is 100% on extra small screens and 300px on small and larger screens
                slotProps={{
                    input: {
                        endAdornment: searchTerm && (
                            <InputAdornment position="end">
                                <IconButton
                                size="small"
                                onClick={() => setSearchTerm('')}
                                edge="end"
                                >
                                    <Clear fontSize="small" />
                                </IconButton>
                            </InputAdornment>
                        )
                    }
                }}
            />
            </Box>
            {filteredData.length === 0 ? (
                <Box sx={{textAlign:"center"}}><Typography variant="h6">No products found for {searchTerm}</Typography></Box>
            ): (
            <Box sx={{
                display:"grid",
                gridTemplateColumns: {
                    xs: '1fr', /*1fr means 1 column taking full space*/
                    sm: 'repeat(2,1fr)', /*2,1fr means 2 columns each taking equal space*/
                    md: 'repeat(3,1fr)' /*3,1fr means 3 columns each taking equal space*/
                }
                ,gap: 3 /*gap between grid items*/
            }}>
                {filteredData.map((product: Product)=>( //map through products array to create ProductCard for each product
                    <ProductCard key={product.id} product={product} />//key is unique identifier for each product so react can track them efficiently and udpate only changed items

                ))}
            </Box>
            )}
        </Container>
    )
}

export default Home;
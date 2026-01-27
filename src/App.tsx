import { BrowserRouter as Router,Route, Routes } from "react-router-dom";
//import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Home from "./Home/Home";
import ProductDetails from "./ProductDetails/ProductDetails";
import Navbar from "./Navbar/Navbar";
import { CartProvider } from "./CartContext"; 
function App() {
  return (
    <CartProvider>
      <CssBaseline />
      <Router>
        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path = "/product/:id" element={<ProductDetails/>}/>
          </Routes>
        </div>
      </Router>
    </CartProvider>
  )
}



export default App;
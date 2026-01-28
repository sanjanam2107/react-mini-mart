import { BrowserRouter as Router,Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Home from "./Home/Home";
import ProductDetails from "./ProductDetails/ProductDetails";
import Navbar from "./Navbar/Navbar";
import { CartProvider } from "./CartContext"; 
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'; // Import QueryClient and QueryClientProvider for React Query
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
//react query devtools helps to debug react query states so that we can see the cache data and query status in browser

const queryClient = new QueryClient( //its like a cache manager, data sharing across components
  {
    defaultOptions: {
      queries: {
        staleTime: 2 * 60 * 1000, // 2 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
        refetchOnWindowFocus: false, // Disable refetch when you switch back to the tab
      },
    },
  }
);

import theme from "./themes/theme";
function App() {
  return (
      <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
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
    </ThemeProvider>
    <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}



export default App;
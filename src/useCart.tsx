import { createContext,useContext } from "react";
    
export const CartContext = createContext({
    cartCount: 0,
    addToCart:() => {},
    removeFromCart: () => {}

});

export const useCart = () => useContext(CartContext); // Custom hook for easier context consumption
//can access cart state and functions via this hook



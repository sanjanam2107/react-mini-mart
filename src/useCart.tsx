import { createContext, useContext } from "react";

type CartItem = {
    id: number;
    count: number;   
}

type CartContextType = {
    cartItems: CartItem[];
    addToCart: (product: CartItem) => void;
    incrementCount: (id: number) => void;
    decrementCount: (id: number) => void;
    isInCart: (id: number) => boolean;
    getProductCount: (id: number) => number;
    getTotalCount: () => number;
}
    
export const CartContext = createContext<CartContextType>({
    cartItems: [],
    addToCart: () => {},
    incrementCount: () => {},
    decrementCount: () => {},
    isInCart: () => false,
    getProductCount: () => 0,
    getTotalCount: () => 0
});

export const useCart = () => useContext(CartContext);
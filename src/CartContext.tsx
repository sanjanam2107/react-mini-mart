import React, {useState,useEffect} from 'react';
import { CartContext } from './useCart';
import type { CartItem } from './types/cartitem';

export const CartProvider = ({children}: {children: React.ReactNode}) => {
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        const savedCart = localStorage.getItem('cartItems');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product: CartItem) => {
        setCartItems(prev => {
            const existingItem = prev.find(item => item.id === product.id);
            if (existingItem) {
                return prev.map(item => 
                    item.id === product.id ? {...item, count: item.count + 1} : item
                );
            } else {
                return [...prev, {...product, count: product.count+1}]; //... means spread operator to copy existing items
            }
        })
    }
    const incrementCount = (id: number) => {
        setCartItems(prev => 
            prev.map(item => 
                item.id === id ? {...item, count: item.count + 1} : item
            )
        );
    }

    const decrementCount = (id: number) => {
        setCartItems(prev => {
            const item = prev.find(item => item.id === id);
            if (item && item.count === 1) {
                return prev.filter(item => item.id !== id); // Remove item if count is 1

        } else {
                return prev.map(item => 
                    item.id === id ? {...item, count: item.count - 1} : item
                );
            }
        }
    )
}
    const isInCart = (id: number) => {
        return cartItems.some(item => item.id === id); //some checks if at least one item matches the condition

    }
    const getProductCount = (id: number) => {
        const item = cartItems.find(item => item.id === id);
        return item ? item.count : 0;
    }

    const getTotalCount = () => {
        return cartItems.reduce((total, item) => total + item.count, 0);
    }

    return (
        <CartContext.Provider value={{cartItems, addToCart,incrementCount,decrementCount,isInCart,getProductCount,getTotalCount}}>
            {children}
        </CartContext.Provider>
    )
}

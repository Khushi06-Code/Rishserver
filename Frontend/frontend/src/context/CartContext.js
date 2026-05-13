import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([]);

    const addToCart = (item) => {
        setCart([...cart, item]);
    };

    const removeItem = (index) => {
        const updated = [...cart];
        updated.splice(index, 1);
        setCart(updated);
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeItem, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {
        setCartItems((preCart) =>{
            const existingItem = preCart.find( 
                (i) => i.id === item.id && i.size === item.size
            );

            if(existingItem){
                return preCart.map((i) =>
                    i.id === item.id && i.size === item.size
                    ? {...i,qty: i.qty + item.qty, totalprice: (i.qty + item.qty) * i.price}
                    :i
                );
            }
            return [...preCart, item];      
        });
    };

    const removeFromCart = (id, size) => {
        setCartItems(cartItems.filter((item) => !(item.id === id && item.size === size)));
    };

    const cartTotal = cartItems.reduce((acc, item) => acc + item.totalprice, 0);

    const clearCart = () => {
        setCartItems([]);
    };


    return (
        <CartContext.Provider value={{cartItems, addToCart, removeFromCart, cartTotal, clearCart}}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);


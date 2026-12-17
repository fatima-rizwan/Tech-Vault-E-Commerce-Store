import { toast, Bounce } from 'react-toastify';
import { createContext, useContext, useState, useMemo } from "react";
import { initialProducts } from "../data/product";

const CartContext = createContext();

export const CartProvider = (props) => {

    const [cart, setCart] = useState([])

    const products = initialProducts;

    //add items in to the cart
    const addToCart = (product) => {
        toast.success('Item Added To Cart', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setCart((prevCart) => {
            const existingItem = prevCart.find(item => item.id === product.id)
            if (existingItem) {
                return prevCart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 }
                    : item
                )
            }
            else {
                return [...prevCart, { ...product, quantity: 1 }]
            }
        })
    }

    // remove item from the cart 

    const removeFromCart = (productId, removeAll = false) => {
        toast.success('Item Removed From Cart', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setCart((prevCart) => {
            const existingItem = prevCart.find(item => item.id === productId)

            if (!existingItem) return prevCart

            if (removeAll || existingItem.quantity === 1) {
                return prevCart.filter(item => item.id !== productId)
            }
            else {
                return prevCart.map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
            }
        })

    }

    //removing cart 

    const clearCart = () => setCart([])

    //increasing cart count

    const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart])

    //cart total price 

    const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart])



    return (
        <CartContext.Provider value={{ products, cart, addToCart, clearCart, cartTotal, cartCount, removeFromCart }}>
            {props.children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);

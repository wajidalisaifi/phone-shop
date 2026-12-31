import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([])

    const addToCart = (product) => {
        const itemInCart = cartItems.find((item) => item.id == product.id)

        if (itemInCart) {
            const updateCart = cartItems.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            )
            setCartItems(updateCart)
            toast.success("product quantity is increase")
        }
        else {
            setCartItems([...cartItems, { ...product, quantity: 1 }])
            toast.success("product is add to cart!")
        }
    }

    const updateQuantity = (productId, action) => {
        setCartItems(cartItems.map((item) => {
            if (item.id === productId) {
                let newUnit = item.quantity
                if (action === "increase") {
                    newUnit = newUnit + 1
                    toast.success("product is increase")
                }
                else if (action === "decrease") {
                    newUnit = newUnit - 1
                    toast.success("product is decrease")
                }

                return newUnit > 0 ? { ...item, quantity: newUnit } : null
            }
            return item
        }).filter(item => item != null))
    }

    const deleteItem = (productId) => {
        setCartItems( cartItems.filter((item) => item.id !== productId))
        toast.success("product is detele from the cart")
    }

    return (
        <CartContext.Provider value={{ cartItems, setCartItems, addToCart, updateQuantity, deleteItem }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)
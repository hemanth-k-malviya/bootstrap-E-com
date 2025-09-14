import React, { createContext, useState } from 'react'
import { toast } from 'react-toastify';
const Context = createContext();

export default function ContextAPI({ children }) {

    const intialCart = JSON.parse(localStorage.getItem('cartItem')) ?? [];
    const [cartItem, setCartItem] = useState(intialCart);

        const addToCart = (productData) => {

        let checkCart = cartItem.filter((v, i) => {
            if (v.id == productData.id) {
                return v;
            }
        });
        if (checkCart.length > 0) {
            let upadatedCart = cartItem.map((v, i) => {
                if (v.id == productData.id) {
                    if (v.quantity < 5) {
                        v.quantity++;
                        toast.success("updated to cart successfuly !")
                        return v;
                    } else {
                        toast.error("Maximum quantity reached !")
                        return v;
                    }


                } else {
                    return v;
                }
            });

            var finalData = [...upadatedCart];
            setCartItem(finalData);
            localStorage.setItem('cartItem', JSON.stringify(finalData));

        } else {
            const dataAdd = {
                id: productData.id,
                name: productData.name,
                price: productData.price,
                quantity: 1,
                image: productData.image,
                discription: productData.discription
            };

            var finalData = [dataAdd, ...cartItem];
            setCartItem(finalData);
            localStorage.setItem('cartItem', JSON.stringify(finalData));

            toast.success("Add to cart successfuly !")
        }

    }

    const data = { cartItem, setCartItem, addToCart }


    return (
        <>
            <Context.Provider value={data}>
                {children}
            </Context.Provider>
        </>
    )
}

export { Context };
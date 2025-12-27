import React, {createContext, useState} from "react";
import all_product from "../Component/Assets/all_product"


export const ShopContext = createContext(null);

const getDefaultCart = ()=> {
    let cart = {} 
    //create a cart object
    for(let index = 0; index < all_product.length; index++){
        cart[index] = 0; 
        // cart will consist of properties named from  1 - all_product.length
        // value of cart[index] (a property) is quantity of the product that have id match with the property name
    }
    return cart;
}


const ShopContextProvider = (props) => {
    const[cartItem, setCart] = useState(getDefaultCart())
    
    // console.log(cartItem);

    const addToCart = (itemId) => {
        setCart((prev) => ({
            ...prev, //the previous state of cartItem
            [itemId]:prev[itemId] + 1 
            // update value for the property itemId (the product was added from ProductDisplay.jsx), 
            // means that the quantity of the product with the id match with the proerty name 
        })) 
        
        
    }
    // console.log(cartItem);
    const removeFromCart = (itemId) => {
        setCart((prev) => ({
            ...prev,
            [itemId]: prev[itemId] - 1
        }))
        // same idea with addToCart, but reduce the value of itemId by 1 instead of add
    }

    const getTotalAmount = () => {
        let total = 0
        for (const item in cartItem){ //loop through the cartItem(object that have every id of product as properties(item) and their value the amount of that item are chose)
            if (cartItem[item] > 0){ //find item-aproperty (product id) that have value bigger than 1 (find the product id that was chose)
                let itemInfo = all_product.find((product) => product.id === Number(item)) 
                //find an object inside all_product that have the same id with the item(convert to number)
                //after the object which was satisfied, was found, asign it to an object called itemInfo
                total += itemInfo.new_price *cartItem[item] 
                //take new_price property from iteminfo obj(id, name, new_price, ...) and * it with cartItem[item] (value of that item - quantity of that product)
            }
            
        }
        return total;
    }

    const getTotalItem = () => {
        let total_items = 0;
        for (const item in cartItem){
            if(cartItem[item] > 0)
                total_items += cartItem[item]
        }
        return total_items;
    }

    const context_Value = {all_product, cartItem, addToCart, removeFromCart, getTotalAmount, getTotalItem}
    return(
        <ShopContext.Provider value={context_Value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;
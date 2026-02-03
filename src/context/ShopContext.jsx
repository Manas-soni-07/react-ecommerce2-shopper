import React, { createContext, useState } from "react";
import ProductFile from "../components/asset/ProductFile";

export const  ShopContext = createContext(null);
const getInCart = ()=>{
    let cart ={};
    for (let i=0 ; i<ProductFile.length +1; i++){
        cart[i]=0
    }
    return cart;
}
const ShopContextProvider = (props)=>{
    const [cartItem , setCartItem]= useState(getInCart)

    const addCartItem =(itemId)=>{
        setCartItem((prev)=>({...prev ,[itemId]:prev[itemId]+1}))
    }

    const removeCartItem =(itemId)=>{
        setCartItem((prev)=>({...prev ,[itemId]:prev[itemId]-1}))
    }
    const getTotalBill=()=>{
        let totalAmount =0;
        for(const item in cartItem){
            if(cartItem[item]>0){
                let itemInfo = ProductFile.find((product)=>product.id===Number(item)) 
             totalAmount +=  cartItem[item] *itemInfo.new_price ;
            }
        }
        return totalAmount
    }
    const cartCounter =()=>{
        let totalItem = 0;
        for(const num in cartItem){
            if(cartItem[num]>0){
                totalItem +=cartItem[num]
            }
        }
        return totalItem;
    }
    const contextValue ={cartCounter, ProductFile , cartItem ,addCartItem , removeCartItem ,getTotalBill}

    return(
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
} 
export default ShopContextProvider;
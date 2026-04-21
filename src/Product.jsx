import React,{useState,useContext,createContext} from 'react'
import {Data,RealCart} from "./App.jsx"


export const Items=createContext()

const Product = ({product}) => {
    const {cartItems,setCartItems}=useContext(Data)
    const {cart,setCart}=useContext(RealCart);
    const [addCart,setAddCart]=useState(false);
  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
      <div className='product'>
        <Items.Provider value={{product}}>
      <div className='pName'>{product.name}</div>
        <div className="pImage" style={{backgroundImage:`url(${product.img})`}}></div> 
   
<div className="bottom">
    <div className="pPrice">{product.price}</div>
    {addCart?<button style={{height:"30px",maxWidth:"maxContent",color:"red",fontWeight:"400px"}} onClick={()=>{
        setAddCart(false);
         setCartItems(cartItems-1);
        removeItem(product.id)}}>Remove</button>:<button onClick={()=>{setAddCart(true); setCartItems(cartItems+1);
            setCart((prev)=>[...prev,product])

         }}>Add</button>}
    
</div>
      
</Items.Provider>
    </div>
  )
}

export default Product

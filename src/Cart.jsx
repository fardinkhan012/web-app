import React,{useContext} from 'react'
import {Data,RealCart} from "./App.jsx"

const Cart = () => {
      const {cart,setCart}=useContext(RealCart);
        const {cartItems,setCartItems}=useContext(Data)
      const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };
  return (
    <div className='cart' style={{height:"calc(100vh-43px)",width:"100%",display:"flex",justifyContent:"space-evenly",padding:"10px",gap:"10px",flexWrap:"wrap",backgroundColor:"rgb(220, 219, 226)"}}>
     
     {cart.length===0?<h1>no items in cart</h1>:cart.map((c)=>(
      
        <div className='product' key={c.id}>
            
           <div className='pName'>{c.name}</div>
             <div className="pImage" style={{backgroundImage:`url(${c.img})`}}></div> 
        
     <div className="bottom">
         <div className="pPrice">{c.price}</div>
         <button onClick={()=>{removeItem(c.id);setCartItems(cartItems-1)}}>Remove</button>
    </div>
    </div>
      ))}
      </div>
  )
}

export default Cart

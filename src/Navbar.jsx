import React,{useContext} from 'react'
import {Data} from "./App.jsx"


const Navbar = ({setComponent}) => {
  const {cartItems}= useContext(Data)
  return (
    <div className='navbar'>
     <button onClick={()=>setComponent("home")}>Home</button>
     <button onClick={()=>setComponent("cart")}>Cart {cartItems}</button>
     <button onClick={()=>setComponent("login")}>Login</button>
     
    </div>
  )
}

export default Navbar

import React,{useState,createContext} from 'react'
import Navbar from "./Navbar.jsx"
import Home from "./Home.jsx"
import Login from "./Login.jsx"
import Cart from "./Cart.jsx"

import "./index.css"
export const Data=createContext();
export const RealCart=createContext();

const App = () => {
  const [component,setComponent]=useState("home")
  const [cartItems,setCartItems]=useState(0)
  const [cart,setCart]=useState([])

  


  return (
    <div>
      <Data.Provider value={{cartItems,setCartItems}}>
        <RealCart.Provider value={{cart,setCart}}>
      <Navbar setComponent={setComponent}/>
{component==="home" &&<Home/>}
{component==="login" &&<Login/>}
{component==="cart" &&<Cart/>}

</RealCart.Provider>
</Data.Provider>

    </div>
  )
}

export default App

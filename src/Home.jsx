import React from 'react'
import Product from "./Product.jsx"

const Home = () => {
const products = [
  {
    id: 1,
    name: "iPhone 14",
    price: 69999,
    img: "https://m.media-amazon.com/images/I/61bK6PMOC3L._SX679_.jpg"
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    price: 74999,
    img: "https://m.media-amazon.com/images/I/71goZuIha-L._SX679_.jpg"
  },
  {
    id: 3,
    name: "OnePlus 11",
    price: 56999,
    img: "https://m.media-amazon.com/images/I/61amb0CfMGL._SX679_.jpg"
  },
  {
    id: 4,
    name: "Nike Air Max Shoes",
    price: 4999,
    img: "https://m.media-amazon.com/images/I/71w3oJ7aWyL._UY500_.jpg"
  },
  {
    id: 5,
    name: "Adidas Running Shoes",
    price: 3999,
    img: "https://m.media-amazon.com/images/I/61utX8kBDlL._UY500_.jpg"
  },
  {
    id: 6,
    name: "HP Laptop 15s",
    price: 52999,
    img: "https://m.media-amazon.com/images/I/71f5Eu5lJSL._SX679_.jpg"
  },
  {
    id: 7,
    name: "Dell Inspiron Laptop",
    price: 58999,
    img: "https://m.media-amazon.com/images/I/71jG+e7roXL._SX679_.jpg"
  },
  {
    id: 8,
    name: "Boat Rockerz Headphones",
    price: 1499,
    img: "https://m.media-amazon.com/images/I/61u1VALn6JL._SX522_.jpg"
  }
];

  return (
    <div>
      
    <div style={{display:"flex",justifyContent:"space-evenly",padding:"10px",gap:"20px",flexWrap:"wrap",backgroundColor:"rgb(220, 219, 226)"}}>
     
      {products.map((product)=>{
  return <Product  key={product.id} product={product}/>
})}
    </div>
    </div>
  )
}

export default Home

import { useState } from "react";

import "./Products.css";






function Products({ cart, setCart }) {
    const [search, setSearch] = useState("");

const products = [

    

  {
    id: 1,
    name: "Nike Shoes",
    price: 999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },

  {
    id: 2,
    name: "Smart Watch",
    price: 1499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },

  {
    id: 3,
    name: "Yamaha MT-15",
    price: 300000,
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39"
  },

  {
    id: 4,
    name: "iPhone 15",
    price: 79999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },

  {
    id: 5,
    name: "Laptop",
    price: 55999,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
  },

  {
    id: 6,
    name: "Headphones",
    price: 2999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  },

  {
    id: 7,
    name: "Smart TV",
    price: 45999,
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6"
  },

  {
    id: 8,
    name: "Gaming Mouse",
    price: 1499,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db"
  },

  {
    id: 9,
    name: "Keyboard",
    price: 1999,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
  },

  {
    id: 10,
    name: "Camera",
    price: 65999,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
  },

  {
    id: 11,
    name: "T-Shirt",
    price: 799,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },

  {
    id: 12,
    name: "Jeans",
    price: 1499,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
  },

  {
    id: 13,
    name: "Jacket",
    price: 2999,
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234"
  },

  {
    id: 14,
    name: "Bag",
    price: 2499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },

  {
    id: 15,
    name: "Sunglasses",
    price: 999,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  }

];


  const addToCart = (product) => {

    setCart([...cart, product]);

    alert(product.name + " Added To Cart");

    console.log([...cart, product]);

  };



  

 return (

  <div className="products-container">

    <h1>Products</h1>

    {/* SEARCH BOX */}
    <input
      type="text"
      placeholder="Search Products"
      className="search-box"

      onChange={(e) => {
        setSearch(e.target.value);
      }}
    />

    <div className="products-grid">

      {

        products

        .filter((item) =>

          item.name
          .toLowerCase()
          .includes(search.toLowerCase())

        )

        .map((item) => (

          <div className="product-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h2>{item.name}</h2>

            <p>₹{item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add To Cart
            </button>

          </div>

        ))

      }

    </div>

  </div>

);}



export default Products;
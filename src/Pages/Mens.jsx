import React, { useState } from "react";
import './ProductList.css';
import men1 from "./menss1.jpg"
import men2 from "./menss2.jpg"
import men3 from "./menss3.jpg"
import men4 from "./menss4.jpg"
import { useNavigate } from "react-router-dom";

function MenList() {
  const [cart, setCart] = useState([]);
  const navigate=useNavigate()

  const products = [
    { id: 1, title: "classic Black round t-shirt", price: 1499, image: men1 },
    { id: 2, title: "Casio classic watch", price: 999, image: men2 },
    { id: 3, title: "Formal Black Shoe", price: 1199, image: men3 },
    { id: 4, title: "Yellow suit Set", price: 1299, image: men4 },
  ];

  const handleReturn=()=>{
    navigate("/")
  }
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = [...cart.slice(0, index), ...cart.slice(index + 1)];
    setCart(updatedCart);
  };

  const toPrice = cart.reduce((total, item) => total + item.price, 0);

  const order = () => {
    alert(`Your order is ready and total purchase is ₹${toPrice.toFixed(2)}`);
  };

  return (
    <>
    <nav className="navbar navbar-light bg-light ">
                <a className="navbar-brand my-brand">Faso n co</a>
    </nav>
    
    <div className="container">
      <div className="product-section">
        <h1>Mens Zone</h1>
        <div className="Product-container">
          {products.map((product) => (
            <div key={product.id} className="product-id">
              <img src={product.image} className="product-img" alt={product.title} />
              <h2 className="product-title">{product.title}</h2>
              <p className="product-price">₹{product.price}</p>
              <button className="add-to-cart" onClick={() => addToCart(product)}>
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="cart-section">
        <h2 className="cart-text">Your Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty...</p>
        ) : (
          <>
            <ul>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.title} - ₹{item.price}
                  <img src={item.image} className="cart-image"/>
                  <button className="cart-btn" onClick={() => removeFromCart(index)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <h3 className="cart-total">Total: ₹{toPrice.toFixed(2)}</h3>
            <button className="order-btn" onClick={order}>Order Now</button>

            
          </>
          
        )}
      </div>
    </div>
    <button className="return-button" onClick={handleReturn}>Back</button>
</>
    
  );
}


export default MenList;

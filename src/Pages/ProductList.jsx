import React,{useEffect,useState} from "react"
import { useNavigate } from "react-router-dom"
import images from './nav4.jpg'
import './ProductList.css'

function ProductList(){
    const[products,setproducts]=useState([])
    const[cart,setCart]=useState([])
    const navigator=useNavigate()

    const handleLogout=()=>{
        navigator("/")

    }
    const handleReturn=()=>{
        navigator("/")

    }
   
    const addToCart = (product) => {
    setCart([...cart, product]);
  };

    const removeFromCart=(index)=>{
        const updatedCart=[...cart.slice(0,index), ...cart.slice(index+1)]
        setCart(updatedCart)

    }

    const toPrice=cart.reduce((total,item)=>total+item.price,0)

    const order=()=>{
        alert(`your order is ready and your total purchase amount is Rs${toPrice.toFixed(2)}`)
    }

    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then((res)=>res.json())
        .then((data)=>setproducts(data))
        .catch((error)=>console.error("fetch error",products))
    },[])

    return(
        <>
         <nav className="navbar navbar-light bg-light ">
                <a className="nvbar-brand my-brand">Faso n co</a>
                </nav>

        <div className="container">
            <div className="product-section">
                <h1>Fashion Zone</h1>

                <div className="Product-container">
                    {
                        products.map((product)=>(
                            <div key={product.id} className="product-id">
                                <img src={product.image} className="product-img"/>
                                <h2 className="product-title">{product.title}</h2>
                                <p className="product-price">{product.price}</p>
                                <button className="add-to-cart" onClick={()=>addToCart(product)}>Add to cart</button>
                                

                            </div>
                            
                        ))
                    }
                </div>
            </div>

            <div className="cart-section">
                    <h2 className="cart-text">Your Cart</h2>
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                    {
                        cart.length===0?(<p>Your cart is empty...</p>):(
                            <>
                            <ul>
                                {
                                    cart.map((item,index)=>(
                                        <li key={index}>{item.title} - Rs. {item.price} 
                                        <img src={item.image} className="cart-image"/>
                                        <button className="cart-btn" onClick={()=>removeFromCart(index)}>Remove</button>
                                        </li>
                                    ))
                                    
                                }
                            </ul>
                            <h3>Total: ₹ {toPrice.toFixed(2)}</h3>
                            <button onClick={order}>Order Now</button>



                            </>
                        )
                    }
            </div>
            
        </div>
        <button className="return-button" onClick={handleReturn}>Back</button>
        </>
    )

}
export default ProductList
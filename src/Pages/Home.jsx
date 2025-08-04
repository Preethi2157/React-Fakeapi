import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import './Home.css'
import image from './nav4.jpg';
import image1 from './nav2.jpg';
import image2 from './nav3.jpg';
import image3 from './nav1.jpg';
import mens from './mensnav.jpg';
import womens from './women nav.jpg';
import mens1 from './menss2.jpg';
import LoginPopup from "./Login";

function Home() {
    const [showLogin, setShowLogin] = useState(false)
    const navigator = useNavigate()
    const handleMen = () => {
        navigator("/men")
    }
    const handleWomen = () => {
        navigator("/women")
    }
    const handleLogin = () => {
        navigator("/login")
    }
    const handleBrowse=()=>{
        navigator("/product")
    }

    return (
        <>

            <nav className="navbar navbar-light bg-light ">
                <a className="navbar-brand my-brand">Faso n co</a>
                <form className="form-inline">
                   
                    <button
                        className="btn btn-outline-success me-2"
                        type="button"
                        onClick={handleLogin}>
                    
                        Login/Sign-up
                    </button>
                </form>
            </nav>


            <div className="display-image">
                <div className="images-1">
                    <img src={image} className="nav-1" />
                    <img src={image1} className="nav-2" />

                </div>
                <div className="quote">
                    <p>Let Your</p>
                    <h1>Fashion</h1>
                    <p>speaks...</p>
                </div>
                <div className="images-2">
                    <img src={image2} className="nav-3" />
                    <img src={image3} className="nav-4" />
                </div>
            </div><hr />
            <div className="Browse-cat">
                <p className="quote-text">
    Shopping isn’t just about buying clothes; it’s about discovering pieces that express who you are. Every item in your cart is a story waiting to be worn, a moment of confidence stitched into fabric. Fashion is not just what you wear — it’s how you feel when you wear it. So go ahead, find the look that speaks your style, and let your wardrobe do the talking
  </p>
            <button onClick={handleBrowse} className="browse-btn">Browse Products</button></div>
            <div>
                
            </div>

            <div className="category-nav">
                <div className="mens-nav">
                    <img src={mens} onClick={handleMen} className="mens-img" />
                    <h2>Mens</h2>
                </div>
                <div className="womens-nav">
                    <img src={womens} onClick={handleWomen} className="womens-img" />
                    <h2>Womens</h2>
                </div>
            </div>


        </>
    )
}
export default Home
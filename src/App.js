import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import logo from './logo.svg';
import './App.css';
import Home from './Pages/Home';
import ProductList from './Pages/ProductList';
import MenList from './Pages/Mens';
import WomenList from './Pages/Womens';
import Signup1 from './Pages/Signup';
import LoginPopup from './Pages/Login';

function App() {
  return (
    <>
    <Router>
     <Routes>
           
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<ProductList/>}/>
          <Route path="/men" element={<MenList/>}/>
          <Route path="/women" element={<WomenList/>}/>
          <Route path="/signup" element={<Signup1/>}/>
          <Route path="/login" element={<LoginPopup/>}/>
          
          
        </Routes>
      </Router>
      </>
      )
      }

export default App;

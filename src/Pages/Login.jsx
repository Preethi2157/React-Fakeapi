import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css'


function LoginPopup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup=()=>{
    navigate("/signup")
  }

  const handleLogin = async (e) => {
    e.preventDefault();
   
    const res = await fetch(`http://localhost:5000/users?email=${email}&password=${password}`);
    const data = await res.json();

    if (data.length > 0) {
      navigate('/');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <>
    <nav className="navbar   ">
                <a className="navbar-brand my-brand">Faso n co</a>
    </nav>

    <div className="popup-backdrop">
      <div className="popup-box">
        
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email" value={email}
            onChange={(e) => setEmail(e.target.value)} required /><br />
          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)} required /><br />
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit">Login</button>
        </form>
        New user?<button className='btn btn-danger ' onClick={handleSignup}>Signup</button>
      </div>
    </div>
    </>
  );
}

export default LoginPopup;



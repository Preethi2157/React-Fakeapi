import React, { useState } from 'react';
import './signup.css'
import LoginPopup from './Login'; 

function Signup1() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showLogin, setShowLogin] = useState(false); 

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      
      const checkRes = await fetch(`http://localhost:5000/users?email=${email}`);
      const existingUsers = await checkRes.json();

      if (existingUsers.length > 0) {
        setError('User already exists!');
        return;
      }

    
      const createRes = await fetch('http://localhost:5000/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (createRes.ok) {
        
        setShowLogin(true);
        setError('');
        setEmail('');
        setPassword('');
      } else {
        setError('Signup failed. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Try later.');
    }
  };

  return (
    <>
     <nav className="navbar   ">
                <a className="navbar-brand my-brand">Faso n co</a>
    </nav>
    
    <div className='parent-cnt'>
    <div className="signup-container">
      <h2>Signup</h2>
      <form onSubmit={handleSignup}>
        <div className="form-group mb-3">
        <input 
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br /></div>
        <div className="form-group mb-3">
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br /></div>


        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button className='btn btn-primary' type="submit">Create Account</button>
      </form>
      </div>

      
      {showLogin && <LoginPopup onClose={() => setShowLogin(false)} />}
    </div>
    </>
  );
}

export default Signup1;

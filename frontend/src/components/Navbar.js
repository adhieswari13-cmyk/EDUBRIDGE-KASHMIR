import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode';
import './Navbar.css';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUsername(decoded.email || decoded.username || '');
        setIsLoggedIn(true);
      } catch (e) {
        setIsLoggedIn(false);
        setUsername('');
      }
    } else {
      setIsLoggedIn(false);
      setUsername('');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUsername('');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="logo">EduBridge Kashmir</div>
      <div className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/colleges">Colleges</Link>
        <Link to="/scholarships">Scholarships</Link>
        <Link to="/admin">Admin</Link>
        {isLoggedIn ? (
          <div className="profile-menu">
            <img
              src="/profile-icon.png"
              alt="Profile"
              className="profile-icon"
            />
            <span className="navbar-username">{username}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

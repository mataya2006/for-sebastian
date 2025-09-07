import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './components/Login.js';
import Dashboard from './components/Dashboard.js';
import Products from './components/Products.js';
import Orders from './components/Orders.js';
import './App.css'; // For general app styling

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // In a real app, this would be managed with context/Redux and tokens

  const handleLogin = (username, password) => {
    // In a real app, send to API for authentication
    if (username === 'admin' && password === 'admin') { // Simple mock for demonstration
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <div className="app-container">
        {!isAuthenticated ? (
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        ) : (
          <div className="dashboard-layout">
            <aside className="sidebar">
              <div className="logo">Admin Dashboard</div>
              <nav className="nav-menu">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/products">Products</Link>
                <Link to="/orders">Orders</Link>
                <button onClick={handleLogout} className="logout-button">Logout</button>
              </nav>
            </aside>
            <main className="main-content">
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="*" element={<Navigate to="/dashboard" />} />
              </Routes>
            </main>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
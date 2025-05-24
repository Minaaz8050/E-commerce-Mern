import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header style={{ background: '#333', color: '#fff', padding: '1rem' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>
          <h2>E-Shop</h2>
        </Link>
        <div>
          <Link to="/cart" style={{ color: '#fff', marginRight: '1rem' }}>
            Cart
          </Link>
          <Link to="/login" style={{ color: '#fff' }}>
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
import React from 'react';
import { Link } from 'react-router-dom';

const Product = ({ product }) => {
  return (
    <div style={{ border: '1px solid #eee', padding: '1rem', margin: '1rem' }}>
      <Link to={`/product/${product._id}`}>
        <img src={product.image} alt={product.name} width="100%" />
      </Link>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <Link to={`/product/${product._id}`}>View</Link>
    </div>
  );
};

export default Product;
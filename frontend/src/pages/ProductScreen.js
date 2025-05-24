import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductDetails } from '../actions/productActions';
import Loader from '../components/Loader';

const ProductScreen = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const productDetails = useSelector((state) => state.productDetails);
  const { loading, error, product } = productDetails;

  const [qty, setQty] = useState(1);

  useEffect(() => {
    dispatch(getProductDetails(id));
  }, [dispatch, id]);

  const addToCartHandler = () => {
    window.location.href = `/cart?id=${id}&qty=${qty}`;
  };

  return loading ? (
    <Loader />
  ) : error ? (
    <p>{error}</p>
  ) : (
    <div>
      <img src={product.image} alt={product.name} width="300px" />
      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <p>Description: {product.description}</p>
      <label>
        Quantity:
        <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
          {[...Array(product.countInStock).keys()].map((x) => (
            <option key={x + 1} value={x + 1}>
              {x + 1}
            </option>
          ))}
        </select>
      </label>
      <br />
      <button onClick={addToCartHandler}>Add to Cart</button>
    </div>
  );
};

export default ProductScreen;
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../actions/cartActions';
import { useSearchParams, useNavigate } from 'react-router-dom';

const CartScreen = () => {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');
  const qty = Number(searchParams.get('qty')) || 1;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  useEffect(() => {
    if (productId) {
      dispatch(addToCart(productId, qty));
    }
  }, [dispatch, productId, qty]);

  const removeHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=checkout');
  };

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.product}>
              <p>{item.name}</p>
              <p>Qty: {item.qty}</p>
              <button onClick={() => removeHandler(item.product)}>Remove</button>
            </div>
          ))}
          <button onClick={checkoutHandler}>Proceed to Checkout</button>
        </>
      )}
    </div>
  );
};

export default CartScreen;
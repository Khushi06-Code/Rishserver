import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import "./Cart.css";

function Cart() {
    const { cart, removeItem } = useContext(CartContext);
    const total = cart.reduce((a, b) => a + b.price, 0);

    return (
        <div className="cart-page">
            <Navbar />
            <div className="cart-container">
                <div className="cart-header">
                    <h2>Your <span className="text-gradient">Cart</span></h2>
                    <p>{cart.length} items</p>
                </div>

                {cart.length === 0 ? (
                    <div className="empty-cart glass">
                        <span className="empty-icon">🛒</span>
                        <h3>Your cart is empty</h3>
                        <p>Looks like you haven't added anything delicious yet.</p>
                        <Link to="/menu" className="btn-primary-modern">
                            Browse Menu
                        </Link>
                    </div>
                ) : (
                    <div className="cart-content">
                        <div className="cart-items">
                            {cart.map((item, index) => (
                                <motion.div 
                                    key={index} 
                                    className="cart-item glass"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="item-details">
                                        <div className="item-icon">🍔</div>
                                        <div>
                                            <h5>{item.name}</h5>
                                            <p className="item-price">₹{item.price}</p>
                                        </div>
                                    </div>
                                    <button
                                        className="btn-remove"
                                        onClick={() => removeItem(index)}
                                    >
                                        Remove 🗑️
                                    </button>
                                </motion.div>
                            ))}
                        </div>

                        <div className="cart-summary glass">
                            <h3>Order Summary</h3>
                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{total}</span>
                            </div>
                            <div className="summary-row">
                                <span>Delivery Fee</span>
                                <span>Free</span>
                            </div>
                            <hr className="summary-divider"/>
                            <div className="summary-row total">
                                <span>Total</span>
                                <span>₹{total}</span>
                            </div>

                            <Link to="/checkout" className="btn-primary-modern checkout-btn">
                                Proceed to Checkout
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;
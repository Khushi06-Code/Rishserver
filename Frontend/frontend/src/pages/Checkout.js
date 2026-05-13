import { QRCodeCanvas } from "qrcode.react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
    const { cart, clearCart } = useContext(CartContext);
    const total = cart.reduce((a, b) => a + b.price, 0);

    const placeOrder = async () => {
        try {
            await axios.post("http://localhost:5000/api/order/create", {
                items: cart,
                total: total,
                table: 1,
                paymentMethod: "UPI"
            });
            alert("Payment Successful & Order Confirmed!");
            clearCart();
        } catch (error) {
            console.error("Order creation failed", error);
            alert("Order failed, please try again");
        }
    };

    return (
        <div className="checkout-page">
            <Navbar />
            
            <div className="checkout-container">
                <motion.div 
                    className="checkout-card glass"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="checkout-header">
                        <h2>Secure <span className="text-gradient">Checkout</span></h2>
                        <p>Complete your payment to enjoy delicious food.</p>
                    </div>

                    {cart.length === 0 ? (
                        <div className="empty-checkout">
                            <h3>No items to checkout!</h3>
                            <Link to="/menu" className="btn-secondary-modern mt-3">Back to Menu</Link>
                        </div>
                    ) : (
                        <div className="checkout-content">
                            <div className="order-summary-small">
                                <h3>Order Total: <span className="total-amount">₹{total}</span></h3>
                                <p>{cart.length} items from RishServe</p>
                            </div>

                            <div className="qr-section">
                                <p className="qr-instructions">Scan QR Code to Pay via UPI</p>
                                <div className="qr-code-wrapper">
                                    <QRCodeCanvas 
                                        value={`upi://pay?pa=khushisuryawanshi006-1@okaxis&pn=RishServer&am=${total}`} 
                                        size={200}
                                        level={"H"}
                                        includeMargin={true}
                                        className="qr-canvas"
                                    />
                                </div>
                                <div className="qr-brand-icons">
                                    <span title="GPay">📱 Google Pay</span>
                                    <span title="PhonePe">💳 PhonePe</span>
                                    <span title="Paytm">👜 Paytm</span>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="btn-primary-modern btn-confirm-payment"
                                onClick={placeOrder}
                            >
                                Confirm Payment Status ✨
                            </motion.button>
                        </div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}

export default Checkout;
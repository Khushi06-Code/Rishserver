import { motion } from "framer-motion";
import "./FoodCard.css";

function FoodCard({ item, addToCart }) {
    return (
        <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="food-card-modern"
        >
            <div className="food-image-container">
                <img
                    src={item.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"}
                    alt={item.name || "Delicious food"}
                    className="food-image"
                />
            </div>
            <div className="food-card-body">
                <h5 className="food-title">{item.name}</h5>
                <p className="food-category">{item.category || "Hot & Fresh"}</p>

                <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="btn-add-cart"
                    onClick={() => addToCart(item)}
                >
                    Add to Cart • ₹{item.price} <span className="cart-icon">🛒</span>
                </motion.button>
            </div>
        </motion.div>
    );
}

export default FoodCard;
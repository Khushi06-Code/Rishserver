import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import "./Menu.css";

function Menu() {
    const [menu, setMenu] = useState([]);
    const { addToCart } = useContext(CartContext);
    const [loading, setLoading] = useState(true);

    const handleAddToCart = (item) => {
        addToCart(item);
        alert(`✅ ${item.name} has been added to your cart successfully!`);
    };

    useEffect(() => {
        axios.get("http://localhost:5000/api/menu")
            .then(res => { 
                setMenu(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching menu", err);
                // Fallback dummy data if backend fails
                setMenu([
                    { _id: '1', name: 'Gourmet Burger', price: 250, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', category: 'Burger' },
                    { _id: '2', name: 'Truffle Pizza', price: 499, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80', category: 'Pizza' }
                ]);
                setLoading(false);
            });
    }, []);

    return (
        <div className="menu-page">
            <Navbar />
            <div className="menu-page-header">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="menu-title"
                >
                    Our <span className="text-gradient">Premium Menu</span>
                </motion.h1>
                <p className="menu-subtitle">Handcrafted with love, just for you.</p>
            </div>

            {loading ? (
                <div className="loading-state">Loading deliciousness...</div>
            ) : (
                <motion.div 
                    className="menu-grid"
                    initial="hidden"
                    animate="show"
                    variants={{
                        hidden: { opacity: 0 },
                        show: {
                            opacity: 1,
                            transition: { staggerChildren: 0.1 }
                        }
                    }}
                >
                    {menu.map((item) => (
                        <motion.div 
                            key={item._id}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                show: { opacity: 1, y: 0 }
                            }}
                        >
                            <FoodCard item={item} addToCart={handleAddToCart} />
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    );
}

export default Menu;
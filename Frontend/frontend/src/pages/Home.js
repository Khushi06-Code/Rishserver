import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Home.css";

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

function Home() {
    return (
        <div className="home-page">
            <Navbar />

            {/* Hero Section */}
            <section className="hero-modern">
                <div className="hero-overlay"></div>
                <motion.div 
                    className="hero-content glass"
                    initial={{ opacity: 0, scale: 0.95, y: 40 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    <span className="hero-badge">100% Fresh Ingredients</span>
                    <h1 className="hero-title">Experience the Joy of <span className="text-gradient">Delicious Food</span></h1>
                    <p className="hero-subtitle">Fast, fresh, and delivered right to your door. Craving something special? We've got you covered.</p>
                    <div className="hero-actions">
                        <Link to="/menu" className="btn-primary-modern">
                            Order Now <span className="arrow">→</span>
                        </Link>
                        <Link to="/menu" className="btn-secondary-modern">
                            View Menu
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Categories Section */}
            <section className="categories-modern">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="section-header"
                >
                    <h2>Explore Our Menu</h2>
                    <p>Craving something exact? Browse our diverse categories.</p>
                </motion.div>

                <motion.div 
                    className="category-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {[
                        { icon: "🍔", name: "Burgers", color: "#FFEDD5" },
                        { icon: "🍕", name: "Pizza", color: "#FEE2E2" },
                        { icon: "🍜", name: "Noodles", color: "#FEF3C7" },
                        { icon: "🥤", name: "Desserts", color: "#E0E7FF" }
                    ].map((cat, idx) => (
                        <motion.div variants={itemVariants} className="category-card-modern" key={idx}>
                            <div className="category-icon" style={{ background: cat.color }}>
                                {cat.icon}
                            </div>
                            <h3>{cat.name}</h3>
                            <Link to="/menu" className="category-link">View options</Link>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="features-modern">
                <div className="features-container">
                    <div className="features-text">
                        <h2>Why Choose <span className="text-gradient">RishServe?</span></h2>
                        <p>We pride ourselves on providing the fastest delivery alongside the most scrupulous commitment to quality and taste.</p>
                    </div>
                    <motion.div 
                        className="feature-grid-modern"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-50px" }}
                    >
                        {[
                            { title: "Fast Delivery", icon: "🚚", desc: "Hot food in under 30 minutes" },
                            { title: "Fresh Food", icon: "🍔", desc: "Locally sourced ingredients" },
                            { title: "Best Quality", icon: "⭐", desc: "Top rated chefs in the city" },
                            { title: "Easy Payment", icon: "💳", desc: "Multiple secure payment options" },
                        ].map((feat, idx) => (
                            <motion.div variants={itemVariants} className="feature-item glass" key={idx}>
                                <span className="feat-icon">{feat.icon}</span>
                                <h4>{feat.title}</h4>
                                <p>{feat.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* App Download Section */}
            <section className="app-section-modern">
                <div className="app-content">
                    <h2>Order anywhere, anytime.</h2>
                    <p>Download our mobile app to save your favorite meals, track your driver, and get exclusive rewards every time you order.</p>
                    <div className="app-buttons">
                        <button className="store-btn android-btn">
                            <span>📱</span> Download for Android
                        </button>
                        <button className="store-btn ios-btn">
                            <span>🍎</span> Download for iOS
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Home;
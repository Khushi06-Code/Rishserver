import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import "./Navbar.css";

function Navbar() {
    const location = useLocation();

    const navLinks = [
        { path: "/", label: "Home" },
        { path: "/menu", label: "Menu" },
        { path: "/cart", label: "Cart 🛒" }
    ];

    return (
        <motion.nav 
            className="navbar-modern"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <div className="navbar-container">
                <Link to="/" className="logo-container">
                    <span className="logo-emoji">🍔</span>
                    <span className="logo-text text-gradient">RishServe</span>
                </Link>

                <div className="nav-links-modern">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.path} 
                            to={link.path}
                            className={`nav-item ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            {link.label}
                            {location.pathname === link.path && (
                                <motion.div 
                                    layoutId="nav-indicator" 
                                    className="nav-indicator"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                        </Link>
                    ))}
                </div>
            </div>
        </motion.nav>
    );

}

export default Navbar;
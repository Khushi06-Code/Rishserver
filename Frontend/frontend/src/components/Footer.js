import React from "react"
import "./Footer.css"

function Footer() {

    return (

        <footer className="footer">

            <div className="footer-container">

                <div className="footer-section">
                    <h3>RishServer</h3>
                    <p>Delicious food served fresh every day. Order your favourite meals anytime.</p>
                </div>

                <div className="footer-section">
                    <h3>About Us</h3>
                    <p>We provide tasty and hygienic food with fast delivery service.</p>
                </div>

                <div className="footer-section">
                    <h3>Contact</h3>
                    <p>📞 +91 7322939616</p>
                    <p>📧 rishserver@gmail.com</p>
                </div>

                <div className="footer-section">
                    <h3>Location</h3>
                    <p>Chhindwara, Madhya Pradesh, India</p>
                </div>

                <div className="footer-section">
                    <h3>Opening Hours</h3>
                    <p>Mon - Sun</p>
                    <p>10:00 AM - 11:00 PM</p>
                </div>

                <div className="footer-section">
                    <h3>Follow Us</h3>
                    <p>Instagram</p>
                    <p>Facebook</p>
                    <p>Twitter</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 RishServer | All Rights Reserved</p>
            </div>

        </footer>

    )

}

export default Footer
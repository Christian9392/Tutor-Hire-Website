import React from "react";
import { FaGraduationCap } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="footer"> 
            <div className="footer-content">
               <div className="footer-logo">
                    <FaGraduationCap data-testid="cap-icon" className="logo-icon-sm"/>
                    <span className="footer-logo-text">TeachTeam</span>
                </div> 

                <div className="footer-links">
                    <a href="/about"> About </a>
                    <a href="/contact"> Contact Us</a>
                    <a href="/privacy"> Privacy Policy</a>
                    <a href="/terms"> Terms of Service</a>
                </div>

            </div>
            <p>&copy; 2025 TeachTeam. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
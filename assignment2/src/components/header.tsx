import React from "react";
import { FaGraduationCap } from "react-icons/fa";

const Header = () => {
    return (
        <header className="header"> 
            <div className="logo-container">
                <FaGraduationCap className="logo-icon" />
                <h1 className="logo-text"> TeachTeam </h1>
            </div>
        </header>
    );
};

export default Header;
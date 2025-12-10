import '../Css/NavBar.css'
import React from 'react'

const NavBar = (props) => {
    return (
        <div className="navbar">
            <div className="navbar-content">
                <div className="navbar-brand">
                    <h2>Basic File Manager</h2>
                </div>
                <div className="navbar-menu">
                    <span className="nav-item">Home</span>
                </div>
            </div>
        </div>
    );
}

export default NavBar

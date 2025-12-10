import React from 'react';
import NavBar from './JavaScript/NavBar';
import Home from './JavaScript/Home';
import Footer from './JavaScript/Footer';
import './Css/App.css';

function App() {
    return (
        <div className="App">
            {/* Background Elements */}
            <div className="floating-shapes">
                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
                <div className="floating-shape"></div>
            </div>
            
            <NavBar />
            
            <div className="content">
                <Home />
            </div>
            
            <Footer />
        </div>
    )
}

export default App

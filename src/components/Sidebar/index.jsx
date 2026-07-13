import React, { useState } from "react";
import { Link } from "react-router-dom";
import SidebarLogo from "../SidebarLogo";
import './sidebar.scss';

const Sidebar = ({ onLogout }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);
    const closeSidebar = () => setIsOpen(false);

    return (
        <>
            <button className="hamburger-btn" onClick={toggleSidebar}>
                ☰
            </button>
            <div 
                className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} 
                onClick={closeSidebar}
            />

            <aside className={`crm-sidebar ${isOpen ? 'open' : ''}`}>
                <nav className="crm-navigation">
                    <SidebarLogo />
                    
                    <Link 
                        to="/" 
                        className="nav-link" 
                        onClick={closeSidebar}
                    >
                        <span className="link-text">Main (Tables)</span>
                    </Link>
                    
                    <Link 
                        to="/employees" 
                        className="nav-link" 
                        onClick={closeSidebar}
                    >
                        <span className="link-text">Employees</span>
                    </Link>
                    
                    <Link 
                        to="/menu" 
                        className="nav-link" 
                        onClick={closeSidebar}
                    >
                        <span className="link-text">Menu</span>
                    </Link>
                    
                    <button 
                        onClick={() => {
                            onLogout();
                            closeSidebar();
                        }} 
                        className="btn-logout"
                    >
                        <span className="link-text">Exit</span>
                    </button>
                </nav>
            </aside>
        </>
    );
};

export default Sidebar;
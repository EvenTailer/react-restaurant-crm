import React from "react";
import { Link } from "react-router-dom";
import SidebarLogo from "../SidebarLogo";
import './sidebar.scss'

const Sidebar = ({onLogout}) => {
    return (
        <aside className="crm-sidebar">
            
            <nav className="crm-navigation">
                <SidebarLogo/>
                <Link to="/" className="nav-link">📊 Main (Tables)</Link>
                <Link to="/employees" className="nav-link">👥 Employees</Link>
                <Link to="/menu" className="nav-link">🍽️ Menu</Link>
                <button onClick={onLogout} className="btn-logout" > Exit</button>
            </nav>
        </aside>


    )
}
export default Sidebar;
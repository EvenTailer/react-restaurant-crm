import React, { useState,useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logOut } from '../../store/authSlice.js';
import './layout.scss';

const MainLayout = () => {

    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    // creat navigate function
    const navigate = useNavigate();

    // out profile
    const handleExit = () => {
        // clear auth in Store
        dispatch(logOut());
        // redirect in login page 
        navigate('/login');
    };
    // gat a date and time for enployees
    function getCurrentDataTime(){
        // date
        const now =new Date();
        const day = String(now.getDate()).padStart(2,'0');
        const month = String(now.getMonth() +1).padStart(2,0);
        const year = String(now.getFullYear()).slice(-2);
        
        // time
        const hours = String(now.getHours()).padStart(2,'0');
        const minutes = String(now.getMinutes()).padStart(2,'0');

        return `📅 ${day}.${month}.${year} - ⏱️ ${hours}:${minutes}`;

    }
    // save date in a state 
    const [timeString,setTimeString] = useState(getCurrentDataTime());
    // update date every 20 second
    useEffect(()=>{
        const interval = setInterval(()=>{
            setTimeString(getCurrentDataTime())
        },10000);

        return ()=> clearInterval(interval)
    },[])

    return (
        <div className="crm-layout">
            <aside className="crm-sidebar">
                <h3 className="sidebar-logo">CRM Restourant</h3>
                <nav className="crm-navigation">
                    <Link to="/" className="nav-link">📊 Main (Tables)</Link>
                    <Link to="/employees" className="nav-link">👥 Employees</Link>
                    <Link to="/menu" className="nav-link">🍽️ Menu</Link>
                    <button onClick={handleExit} className="btn-logout" > Exit</button>
                </nav>
            </aside>
            <div className="crm-container">
                <header className="crm-header">
                    <div className="header-time">
                        <span>{timeString}</span>
                    </div>
                    <div className="heder-title">
                        <h2>The control panel</h2>
                    </div>
                    <div className="header-profile">
                        <div className="user-info">
                            <img src={user?.image} alt="avatar" />
                            <span className="user-name">{user?.firstName}</span>
                        </div>
                        <button onClick={handleExit}>Exit</button>
                    </div>
                </header>

                <main className="crm-main-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default MainLayout;

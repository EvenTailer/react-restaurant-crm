import React from "react";
import { Link,Outlet,useNavigate } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import {logOut} from '../../store/authSlice.js';
import './layout.scss';

const MainLayout =()=>{

    const {user} = useSelector((state)=>state.auth);
    const dispatch = useDispatch();
    // creat navigate function
    const navigate = useNavigate();

    // out profile
    const handleExit = ()=>{
        // clear auth in Store
        dispatch(logOut());
        // redirect in login page 
        navigate('/login');
    };

    return (
        <div className="crm-layout">
            <aside className="crm-sidebar">
                <h3>CRM Restourant</h3>
                <div className="user-profile">
                    <img src={user?.image} alt="avatar" className="user-avatar" />
                    <span className="user-name">{user?.firstName}</span>
                </div>
                <nav className="crm-navigation">
                    <Link to="/" className="nav-link">📊 Main (Tabls)</Link>
                    <Link to="/employees" className="nav-link">👥 Employees</Link>
                    <button onClick={handleExit} className="btn-logout" > Exit</button>
                </nav>
            </aside>

            <main className="crm-main-content">
                <Outlet/>
            </main>
        </div>
    )
}

export default MainLayout;

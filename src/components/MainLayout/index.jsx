import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logOut } from '../../store/authSlice.js';
import TimeandData from "../TimeandData/index.jsx";
import Title from "../Title/index.jsx";
import HeaderProfile from "../HeaderProfile/index.jsx";
import Sidebar from "../Sidebar/index.jsx";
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
    return (
        <div className="crm-layout">
            <Sidebar onLogout={handleExit}/>            
            <div className="crm-container">
                <header className="crm-header">
                    <TimeandData />
                    <Title />
                    <HeaderProfile onLogout = {handleExit}/>
                </header>
                <main className="crm-main-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default MainLayout;

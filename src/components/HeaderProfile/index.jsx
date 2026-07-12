import React from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logOut } from '../../store/authSlice.js';
import './headerProfile.scss'

const HeaderProfile = ({onLogout}) => {
    const { user } = useSelector((state) => state.auth);

    return (
        <div className="header-profile">
            <div className="user-info">
                <img src={user?.image} alt="avatar" />
                <span className="user-name">{user?.firstName}</span>
            </div>
            <button className="btn-exit" onClick={onLogout}>Exit</button>
        </div>

    )
}
export default HeaderProfile;
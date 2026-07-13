import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useLoginMutation } from "../../store/api/apiSlice";
import { setCredentials } from "../../store/authSlice";
import './auth.scss';

const LoginPage = () => {

    // state for user input
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [customError, setCustomError] = useState('');

    // redux tools
    const dispatch = useDispatch();
    const [login, { isLoading }] = useLoginMutation();

    //create navigate function
    const navigate = useNavigate();

    // track to token
    const { token } = useSelector((state) => state.auth);
    useEffect(() => {
        if (token) {
            navigate('/');
        }
    }, [token, navigate])


    // function for submit

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCustomError('');

        // check empty input
        if (!userName || !password) {
            setCustomError('Please, fill in all the fields');
            return;
        }
        try {
            const userData = await login({ username: userName.trim(), password: password.trim() }).unwrap();
            console.log("1. SERVER ANSWER USER_DATA:", userData);
            console.log("2. TOKEN FROM SERVER:", userData?.accessToken);
            dispatch(setCredentials({
                user: {
                    id: userData.id,
                    username: userData.username,
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    image: userData.image,
                    email: userData.email
                },
                token: {
                    accessToken:userData.accessToken,
                    refreshToken:userData.refreshToken,
                }
            }));
            console.log(`Seccess,welcome ${userData.firstName}`);
        } catch (err) {
            console.log("SERVER RESPONSE IN CASE OF ERROR:", err);
            if (err.status === 400) {

                setCustomError('Uncorrect user name or password');
            } else {
                setCustomError('Error connected with server')
            }
        }
    };

    return (
        <div className="auth-container">
            <h2>Login Restourant CRM</h2>
            {customError && <div className="error-massage">{customError}</div>}

            <form onSubmit={handleSubmit}
                className="auth-form">
                <input
                    type="text"
                    placeholder="username"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type="submit"
                    disabled={isLoading}>
                    {isLoading ? 'Checking' : 'login'}

                </button>
            </form>
            <div className="test-credentials">
                <p>Data for test:</p>
                <p>Login: <strong>emilys</strong></p>
                <p>Password: <strong>emilyspass</strong></p>
            </div>
        </div>
    )
}

export default LoginPage;

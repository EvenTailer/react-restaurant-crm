import { createSlice } from "@reduxjs/toolkit";

const tokenFromStorage = localStorage.getItem('crm_token');
const userFromStorage = localStorage.getItem('crm_user');

const initialState = {
    user: userFromStorage ? JSON.parse(userFromStorage) : null,
    token : tokenFromStorage ? JSON.parse(tokenFromStorage): null,
};
const authSlice = createSlice({
    name:'auth',
    initialState,

    reducers:{
        setCredentials:(state,action)=>{
            state.user = action.payload.user;
            state.token = action.payload.token;
            localStorage.setItem('crm_token',JSON.stringify(action.payload.token));
            localStorage.setItem('crm_user',JSON.stringify(action.payload.user));
        },
        logOut:(state)=>{
            state.user = null;
            state.token = null;

            localStorage.removeItem('crm_token');
            localStorage.removeItem('crm_user');
        },
    },
});

export const {setCredentials,logOut} = authSlice.actions;
export default authSlice.reducer;

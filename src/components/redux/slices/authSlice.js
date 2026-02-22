import { createSlice } from "@reduxjs/toolkit";
import { setupToken } from "../../apiServices/apiClient";

const authInitialState = {
    isAuthenticated: false,
    username: '',
    token: '',
}

const authSlice = createSlice({
    name: 'authentication',
    initialState: authInitialState,
    reducers: {
        login: (state, action) => {
            state.isAuthenticated = true;
            state.username = action.payload;
            state.token = action.payload;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.username = '';
            state.token = '';
        },
    }
})

export default authSlice.reducer;

export const {login, logout} = authSlice.actions
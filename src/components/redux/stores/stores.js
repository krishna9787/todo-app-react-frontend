import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice"


export const stores = configureStore({
    reducer: {
        authentication: authReducer,
    },
})
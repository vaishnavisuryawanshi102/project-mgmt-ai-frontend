
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",

    initialState: {
        token: localStorage.getItem("token"),
        user: null,
        loading: true
    },

    reducers: {
        setToken: (state, action) => {
            state.token = action.payload;
            localStorage.setItem("token", action.payload);
        },

        setUser: (state, action) => {
            state.user = action.payload;
            state.loading = false;
        },

        logout: (state) => {
            state.token = null;
            state.user = null;
            state.loading = false;

            localStorage.removeItem("token");
        },

        setLoading: (state, action) => {
            state.loading = action.payload;
        }
    }
});

export const {
    setToken,
    setUser,
    logout,
    setLoading
} = authSlice.actions;

export default authSlice.reducer;

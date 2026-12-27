
import { createContext, useContext, useState } from "react";

import {
    loginUser,
    getToken,
    logoutUser
} from "../services/authService";

// Create Authentication Context
const AuthContext = createContext(null);

// Authentication Provider
export function AuthProvider({ children }) {

    // Check whether a token already exists
    const [token, setToken] = useState(() => getToken());

    // Login function
    const login = async (email, password) => {

        const response = await loginUser(email, password);

        setToken(response.token);

        return response;
    };

    // Logout function
    const logout = () => {

        logoutUser();

        setToken(null);
    };

    // Share authentication information with the application
    const value = {
        token,
        isAuthenticated: Boolean(token),
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom Hook to access Authentication Context
export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}

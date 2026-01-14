import { createContext, useContext, useEffect, useState } from "react";
import { loginApi, logoutApi } from "../api/auth.api";
import api, { 
    setAccessToken, 
    clearAccessToken, 
    markLoggedOut 
} from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [authenticated, setAuthenticated] = useState(false);
    const [userEmail, setUserEmail] = useState(null);
    const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //     const initAuth = async () => {
    //         try {
    //             const res = await api.post("/auth/refresh-token");
    //             setAccessToken(res.data.accessToken);
    //             setAuthenticated(true);
    //             setUserEmail(res.data.email);
    //         } catch (error) {
    //             clearAccessToken();
    //             setAuthenticated(false);
    //         } finally {
    //             setLoading(false)
    //         }
    //     };
    //     initAuth();
    // }, []);
    useEffect(() => { //
        setLoading(false);  // to be replace by the comment thing at the top if accesstoken active
    }, []); //


    const resetAuth = () => {
        clearAccessToken();
        markLoggedOut();
        setAuthenticated(false);
        setUserEmail(null);
    };

    const login = async (form) => {
        const res = await loginApi(form);
        setAccessToken(res.data.accessToken);
        setAuthenticated(true);
        setUserEmail(form.email);
    }

    const logout = async () => {
        try {
            await logoutApi();
        } finally  {
            resetAuth();
        }
    };

    return (
        <AuthContext.Provider 
            value={{
                authenticated,
                userEmail,
                loading,
                login,logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be within AuthProvider");
    }
    return ctx;
};
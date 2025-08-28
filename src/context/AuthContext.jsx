import React, { createContext, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('jwt'));
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const hash = location.hash;
        if (hash) {
            const urlParams = new URLSearchParams(hash.substring(1));
            const jwt = urlParams.get('jwt');
            if (jwt) {
                setToken(jwt);
                localStorage.setItem('jwt', jwt);
                setUser({ name: 'Spotify Host', type: 'host' });
                navigate('/dashboard');
            }            
        }
    }, [location, navigate]);

    const login = () => {
        window.location.href = 'http://localhost:8080/login';
    }
    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('jwt');
        navigate('/');
    };

    const value = { user, token, login, logout, setUser };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
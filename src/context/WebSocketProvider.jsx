import React, { createContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '../hooks/useAuth';

export const WebSocketContext = createContext(null);

export const WebSocketProvider = ({ children }) => {
    const { token } = useAuth();
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        if (token) {
            const newSocket = io('http://localhost:8080', {
                auth: {
                    token: token,
                },
            });

            setSocket(newSocket);

            newSocket.on('connect', () => {
                console.log('WebSocket Connected:', newSocket.id);
            });

            newSocket.on('disconnect', () => {
                console.log('WebSocket disconnected');
            })

            return () => {
                newSocket.disconnect();
            };
        }
    }, [token]);

    return (
        <WebSocketContext.Provider value={socket}>
            {children}
        </WebSocketContext.Provider>
    );
};
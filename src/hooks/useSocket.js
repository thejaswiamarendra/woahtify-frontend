import { useContext } from "react";
import { WebSocketContext } from "../context/WebSocketProvider";

export const useSocket = () => {
    const socket = useContext(WebSocketContext);
    if (socket === undefined) {
        throw new Error('useSocket must be used within a WebSocketProvider');
    }
    return socket;
};
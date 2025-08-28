import React from "react";
import { useAuth } from "../hooks/useAuth";

const LandingPage = () => {
    const { login } = useAuth();

    return (
        <div>
            <button onClick={login}>Login with Spotify</button>
        </div>
    );
};

export default LandingPage;
import React, { useState} from 'react';

const Login: React.FC = () => {
    const [loading] = useState<boolean>(false);
    const [error] = useState<string | null>(null);


    const initiateOAuthLogin = () => {
        window.location.href = `http://localhost:8080/oauth2/authorization/google`;
    };
    return (
        <div className="login-container">
            <h2>Login</h2>
            {error && <div className="error">{error}</div>}
            <button
                onClick={initiateOAuthLogin}
                disabled={loading}
                className="google-login-btn"
            >
                {loading ? 'Loading...' : 'Login with Google'}
            </button>
        </div>
    );
};

export default Login;
import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';

const Login = ({ onBack, onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock login success
        onLoginSuccess();
    };

    return (
        <div className="login-view" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(rgba(0,0,0,0.5), #000)',
            backgroundColor: '#121212',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
        }}>
            <div style={{
                position: 'absolute',
                top: '32px',
                left: '32px'
            }}>
                <button
                    onClick={onBack}
                    style={{
                        background: 'black',
                        border: 'none',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: 'white'
                    }}
                >
                    <ChevronLeft size={24} />
                </button>
            </div>

            <div style={{
                background: '#000',
                padding: '48px',
                borderRadius: '8px',
                width: '100%',
                maxWidth: '450px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: '0 4px 60px rgba(0,0,0,0.5)'
            }}>
                <div style={{
                    fontFamily: '"Brush Script MT", "Comic Sans MS", cursive',
                    fontSize: '48px',
                    color: '#1ed760',
                    fontWeight: 'bold',
                    marginBottom: '40px',
                    letterSpacing: '1px'
                }}>
                    Melodio
                </div>

                <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '40px' }}>Log in to Melodio</h1>

                <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>Email or username</label>
                        <input
                            type="text"
                            placeholder="Email or username"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '14px',
                                background: '#121212',
                                border: '1px solid #727272',
                                borderRadius: '4px',
                                color: 'white',
                                fontSize: '16px'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '32px' }}>
                        <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>Password</label>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '14px',
                                background: '#121212',
                                border: '1px solid #727272',
                                borderRadius: '4px',
                                color: 'white',
                                fontSize: '16px'
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '14px',
                            background: '#1ed760',
                            border: 'none',
                            borderRadius: '32px',
                            color: 'black',
                            fontSize: '18px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            marginBottom: '24px'
                        }}
                    >
                        Log In
                    </button>
                </form>

                <div style={{ borderTop: '1px solid #292929', width: '100%', paddingTop: '24px', textAlign: 'center' }}>
                    <p style={{ color: '#b3b3b3', fontSize: '14px' }}>
                        Don't have an account? <span style={{ color: 'white', textDecoration: 'underline', cursor: 'pointer' }}>Sign up for Melodio</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;

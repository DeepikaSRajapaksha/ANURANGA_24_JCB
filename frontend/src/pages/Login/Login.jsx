import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/authService';
import './Login.css';

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');

        try {
            const data = await loginUser({
                ...formData,
                remember: rememberMe,
            });

            // Store non-sensitive user information in memory if needed.
            console.log('Logged in user:', data.user);

            navigate('/dashboard');

        } catch (err) {
            if (err.response?.status === 422) {
                setError(
                    err.response.data.message ||
                    'Invalid email or password.'
                );
            } else if (err.response?.status === 419) {
                setError('Session expired. Please refresh and try again.');
            } else {
                setError(
                    err.response?.data?.message ||
                    'Unable to connect to the server.'
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">

                <div className="login-banner">
                    <div className="banner-content">
                        <h1>JCB RENTAL</h1>
                        <div className="banner-line"></div>
                        <h2>Powering Your Projects</h2>

                        <p>
                            Reliable machinery rental solutions for
                            construction, development, and every project
                            that builds the future.
                        </p>

                        <div className="banner-footer">
                            <span>STRONG MACHINES.</span>
                            <span>STRONGER RESULTS.</span>
                        </div>
                    </div>
                </div>

                <div className="login-form-section">
                    <div className="login-form-wrapper">

                        <div className="login-logo">
                            <div className="logo-icon">J</div>
                            <span>JCB RENTAL</span>
                        </div>

                        <div className="login-heading">
                            <h2>Welcome Back!</h2>
                            <p>Sign in to access your account.</p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            {error && (
                                <div className="login-error">
                                    {error}
                                </div>
                            )}

                            <div className="login-input-group">
                                <label htmlFor="email">
                                    Email Address
                                </label>

                                <div className="login-input-wrapper">
                                    <span className="input-icon">✉</span>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="username"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="login-input-group">
                                <label htmlFor="password">
                                    Password
                                </label>

                                <div className="login-input-wrapper">
                                    <span className="input-icon">🔒</span>

                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                            </div>

                            <div className="login-options">
                                <label className="remember-option">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) =>
                                            setRememberMe(e.target.checked)
                                        }
                                    />

                                    <span>Remember me</span>
                                </label>

                                <a href="/forgot-password">
                                    Forgot Password?
                                </a>
                            </div>

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >
                                {loading ? 'Signing In...' : 'Sign In'}
                                {!loading && <span>→</span>}
                            </button>

                        </form>

                        <div className="login-divider">
                            <span>SECURE ACCESS</span>
                        </div>

                        <p className="login-bottom-text">
                            © {new Date().getFullYear()} JCB Rental.
                            All rights reserved.
                        </p>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;

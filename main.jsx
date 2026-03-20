import React, { useState } from 'react';
import './App.css';

// Login Component
const Login = ({ onNavigate }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login - switch to home after animation
    setTimeout(() => {
      onNavigate('home');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="left-content">
          <div className="logo-container">
            <div className="logo-icon">
              <svg viewBox="0 0 100 100" className="logo-svg">
                <circle cx="50" cy="50" r="45" fill="white" opacity="0.2"/>
                <path d="M25 50 L45 70 L75 35" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <text x="50" y="90" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">BuyNest</text>
              </svg>
            </div>
          </div>
          <h1 className="welcome-text">Welcome to BuyNest</h1>
          <p className="tagline">Your trusted shopping destination</p>
        </div>
        <div className="left-decoration">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-container">
          <div className="form-header">
            <h2>Sign In</h2>
            <p>Please enter your details to continue</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              className="forgot-password"
              onClick={() => onNavigate('forgot')}
            >
              Forgot Password?
            </button>

            <button type="submit" className="login-button" disabled={isLoading}>
              {isLoading ? (
                <span className="loading-spinner"></span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="form-footer">
            <p className="signup-option">
              Don't have an account?{' '}
              <button onClick={() => onNavigate('signup')}>Sign Up</button>
            </p>
          </div>

          <div className="terms-option">
            <button onClick={() => onNavigate('terms')}>
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Forgot Password Component
const ForgotPassword = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="left-content">
          <div className="logo-container">
            <div className="logo-icon">
              <svg viewBox="0 0 100 100" className="logo-svg">
                <circle cx="50" cy="50" r="45" fill="white" opacity="0.2"/>
                <path d="M25 50 L45 70 L75 35" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <text x="50" y="90" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">BuyNest</text>
              </svg>
            </div>
          </div>
          <h1 className="welcome-text">Welcome to BuyNest</h1>
          <p className="tagline">Your trusted shopping destination</p>
        </div>
        <div className="left-decoration">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-container">
          <button className="back-button" onClick={() => onNavigate('login')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
            Back
          </button>

          <div className="form-header">
            <h2>Reset Password</h2>
            <p>Enter your email to receive reset instructions</p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="login-form">
              <div className="input-group">
                <label htmlFor="reset-email">Email Address</label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </span>
                  <input
                    type="email"
                    id="reset-email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="login-button">
                Send Reset Link
              </button>
            </form>
          ) : (
            <div className="success-message">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <p>Password reset link has been sent to your email!</p>
              <button className="login-button" onClick={() => onNavigate('login')}>
                Back to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Signup Component
const Signup = ({ onNavigate }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      onNavigate('home');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="left-content">
          <div className="logo-container">
            <div className="logo-icon">
              <svg viewBox="0 0 100 100" className="logo-svg">
                <circle cx="50" cy="50" r="45" fill="white" opacity="0.2"/>
                <path d="M25 50 L45 70 L75 35" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <text x="50" y="90" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">BuyNest</text>
              </svg>
            </div>
          </div>
          <h1 className="welcome-text">Welcome to BuyNest</h1>
          <p className="tagline">Join our shopping community</p>
        </div>
        <div className="left-decoration">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-container">
          <button className="back-button" onClick={() => onNavigate('login')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
            Back
          </button>

          <div className="form-header">
            <h2>Create Account</h2>
            <p>Join BuyNest today</p>
          </div>

          <form onSubmit={handleSignup} className="login-form">
            <div className="input-group">
              <label htmlFor="signup-name">Full Name</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </span>
                <input
                  type="text"
                  id="signup-name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="signup-email">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <input
                  type="email"
                  id="signup-email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="signup-password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="signup-password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="login-button" disabled={isLoading}>
              {isLoading ? (
                <span className="loading-spinner"></span>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="form-footer">
            <p className="signup-option">
              Already have an account?{' '}
              <button onClick={() => onNavigate('login')}>Sign In</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Terms and Conditions Component
const TermsAndConditions = ({ onNavigate }) => {
  return (
    <div className="login-container">
      <div className="login-left">
        <div className="left-content">
          <div className="logo-container">
            <div className="logo-icon">
              <svg viewBox="0 0 100 100" className="logo-svg">
                <circle cx="50" cy="50" r="45" fill="white" opacity="0.2"/>
                <path d="M25 50 L45 70 L75 35" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <text x="50" y="90" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">BuyNest</text>
              </svg>
            </div>
          </div>
          <h1 className="welcome-text">Welcome to BuyNest</h1>
          <p className="tagline">Your trusted shopping destination</p>
        </div>
        <div className="left-decoration">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-container terms-container">
          <button className="back-button" onClick={() => onNavigate('login')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
            Back
          </button>

          <div className="form-header">
            <h2>Terms and Conditions</h2>
          </div>

          <div className="terms-content">
            <h3>1. Acceptance of Terms</h3>
            <p>By accessing and using BuyNest, you accept and agree to be bound by the terms and provision of this agreement.</p>

            <h3>2. Use License</h3>
            <p>Permission is granted to temporarily use BuyNest for personal, non-commercial transitory viewing only.</p>

            <h3>3. Privacy Policy</h3>
            <p>Your privacy is important to us. We collect, use, and protect your personal information in accordance with our Privacy Policy.</p>

            <h3>4. User Account</h3>
            <p>You are responsible for maintaining the confidentiality of your account and password.</p>

            <h3>5. Shopping Terms</h3>
            <p>All purchases made through BuyNest are subject to product availability and our return policy.</p>

            <h3>6. Contact Information</h3>
            <p>If you have any questions about these Terms and Conditions, please contact us at support@buynest.com</p>
          </div>

          <button className="login-button" onClick={() => onNavigate('login')}>
            I Accept
          </button>
        </div>
      </div>
    </div>
  );
};

// Home Component (after login)
const Home = ({ onNavigate }) => {
  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-logo">
          <svg viewBox="0 0 100 100" className="logo-svg">
            <circle cx="50" cy="50" r="45" fill="#4A90D9" opacity="0.2"/>
            <path d="M25 50 L45 70 L75 35" stroke="#4A90D9" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1>Welcome to BuyNest!</h1>
        <p>You have successfully logged in.</p>
        <button className="logout-button" onClick={() => onNavigate('login')}>
          Sign Out
        </button>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('login');

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'forgot':
        return <ForgotPassword onNavigate={handleNavigate} />;
      case 'signup':
        return <Signup onNavigate={handleNavigate} />;
      case 'terms':
        return <TermsAndConditions onNavigate={handleNavigate} />;
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      default:
        return <Login onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app">
      {renderPage()}
    </div>
  );
};

export default App;

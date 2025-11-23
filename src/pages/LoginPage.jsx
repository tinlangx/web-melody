import React, { useState } from "react";
import "./LoginPage.css";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="melodies-login">
      <div className="phone-frame">
        {/* Thanh status bar */}
        {/* <header className="status-bar">
          <span className="time">10:00</span>
          <div className="status-right">
            <span className="status-dot" />
            <span className="status-dot battery" />
          </div>
        </header> */}

        {/* Logo + tên app */}
        <div className="logo-block">
          <div className="logo-circle">
            <span className="logo-note">♪</span>
          </div>
          <span className="app-name">Melodies</span>
        </div>

        {/* Tiêu đề */}
        <h2 className="page-title">Login To Continue</h2>

        {/* Form login */}
        <form className="login-form">
          {/* Email */}
          <label className="form-field">
            <span className="field-label">E-Mail</span>
            <input
              type="email"
              placeholder="Enter your email"
              className="field-input"
            />
          </label>

          {/* Password */}
          <label className="form-field">
            <span className="field-label">Password</span>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="field-input password-input"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </label>

          {/* Forgot + Login button */}
          <div className="form-actions">
            <button type="button" className="forgot-btn">
              Forgot password
            </button>
            <button type="submit" className="primary-btn">
              Login
            </button>
          </div>
        </form>

        {/* Social login */}
        <div className="social-section">
          <button className="social-btn google-btn">
            <span className="social-icon">G</span>
            <span>Google Login</span>
          </button>
          <button className="social-btn facebook-btn">
            <span className="social-icon">f</span>
            <span>Facebook Login</span>
          </button>
        </div>

        {/* Sign up */}
        <div className="signup-section">
          <p className="signup-title">Dont Have An Account</p>
          <div className="signup-row">
            <span className="signup-text">Sign Up Here</span>
            <button type="button" className="signup-btn">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

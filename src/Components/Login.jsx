import { useState } from 'react'
import "./login.css";
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { useAuth } from '../Context/AuthContext.jsx'

const Login = () => {
  const [formsData, setFormsData] = useState({
    email: "",
    password: ""
  })

  const [activeTab, setActiveTab] = useState('login')
  const [loading, setLoading] = useState(false)

  const changeData = (e) => {
    setFormsData({
      ...formsData,
      [e.target.name]: e.target.value
    })
  }

  const navigate = useNavigate()
  const { setUser } = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    try {
      const databaseSource = await fetch(
        "http://localhost:3500/api/v1/loginUser",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formsData)
        }
      )

      const data = await databaseSource.json();
      if(!databaseSource.ok){
        alert(data.message || "Login failed. Please try again.")
      }
      alert(data.message);
      console.log("Login data:", formsData)

      setUser({ email: formsData.email });

      localStorage.setItem("currentUserEmail", formsData.email);

      navigate("/home");
    } catch (error) {
      console.error("Login error:", error)
      alert("Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="tnc-login-container">
      <div className="tnc-login-card">
        {/* Header */}
        <div className="tnc-header">
          <h1 className="tnc-logo">TNC</h1>
          <p className="tnc-tagline">Premium Tech Accessories</p>
        </div>

        {/* Tabs */}
        <div className="tnc-tabs">
          <button
            className={`tnc-tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
            type="button"
          >
            Login
          </button>
          <button
            className={`tnc-tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
            type="button"
          >
            Register
          </button>
        </div>

        {/* Login Form */}
        {activeTab === 'login' && (
          <form
            className="tnc-form"
            onSubmit={handleSubmit}
          >
            <div className="tnc-form-group">
              <label htmlFor="email" className="tnc-form-label">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="your@email.com"
                required
                className="tnc-form-input"
                value={formsData.email}
                onChange={changeData}
              />
            </div>

            <div className="tnc-form-group">
              <label htmlFor="password" className="tnc-form-label">
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="Enter your password"
                required
                className="tnc-form-input"
                value={formsData.password}
                onChange={changeData}
              />
            </div>

            <div className="tnc-forgot-password">
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <button 
              type="submit" 
              className="tnc-submit-button"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="tnc-divider">
              <div className="tnc-divider-line"></div>
              <span className="tnc-divider-text">Or sign in with</span>
              <div className="tnc-divider-line"></div>
            </div>

            <div className="tnc-social-login">
              <button type="button" className="tnc-social-button">
                <svg className="tnc-social-icon" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </button>

              <button type="button" className="tnc-social-button">
                <svg className="tnc-social-icon" viewBox="0 0 24 24">
                  <path
                    fill="#000000"
                    d="M17.05 20.28c-.98.95-2.05.8-3.08.38-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.38C2.79 15.25 3.51 7.59 9.05 7.31c1.35.05 2.29.89 3.04.89.9 0 2.29-1.1 3.86-1.02 1.63.15 2.93.74 3.65 1.93-3.07 1.93-2.52 5.86.39 6.89-.53 1.53-1.4 2.6-2.94 3.38l-.37-.29z"
                  />
                  <path
                    fill="#000000"
                    d="M12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
                  />
                </svg>
              </button>
            </div>

            <p className="tnc-signup-prompt">
              Don't have an account?{' '}
              <Link to="/signup" className="tnc-signup-link">
               Sign Up
              </Link>
            </p>
          </form>
        )}

        {/* Register Form - Placeholder
        {activeTab === 'register' && (
          <div className="tnc-register-placeholder">
            <p>Register form coming soon</p>
            <Link to="/signup" className="tnc-submit-button" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>
              Go to Sign Up
            </Link>
          </div>
        )} */}
        <button type="button" className="tnc-tab" onClick={() => navigate("/signup")}>
          Register
        </button>
      </div>
    </div>
  )
}

export default Login
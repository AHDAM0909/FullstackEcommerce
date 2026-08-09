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

    alert(data.message);
    console.log("Login data:", formsData)

    setUser({ email: formsData.email });

    localStorage.setItem("currentUserEmail", formsData.email);

    navigate("/home");
  }

  return (
    <>
      <form
        action=""
        method="post"
        className="auth-form1"
        onSubmit={handleSubmit}
      >
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email
          </label>

          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            required
            className="form-input"
            value={formsData.email}
            onChange={changeData}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">
            Password
          </label>

          <input
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            required
            className="form-input"
            value={formsData.password}
            onChange={changeData}
          />
        </div>

        <div className="form-button">
          <button type="submit" className="btn btn-submit">
            Login
          </button>
        </div>

        <div>
          <p>
            Dont have an account?
            <span>
              <Link to="/signup">Signup</Link>
            </span>
          </p>
        </div>
      </form>
    </>
  )
}

export default Login
import { useState } from 'react'
import "./form.css"
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [formsData, setFormsData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    message: "",
    country: "",
    phone: ""
  })

  const changeData = (e) => {
    setFormsData({ ...formsData, [e.target.name]: e.target.value })
  }
  const [activeTab, setActiveTab] = useState('signup')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate();


  async function handlesubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const databaseSource = await fetch("http://localhost:3500/api/v1/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formsData),
      });
      const data = await databaseSource.json();
     console.log("Backend response:", data);
      console.log("submitting:", formsData);
      if (!databaseSource.ok) {
        alert(data.message || "Signup failed. Please try again.");
        return;
      }
    alert(data.message);
      navigate("/login");
    } catch (error) {
      console.error("Error during signup:", error);
      alert(error.message );
    } finally {
      setLoading(false);
    }
  }


  return (
    <>
      <div className='form-container'>
        <h1 className="form-title">Create Your Account</h1>
        <p className="form-subtitle">
          Join thousands of users and start your journey today.
        </p>

        <form action="" method="post" className='auth-form' onSubmit={handlesubmit}>
          <div className='form-control'>
            <label htmlFor="firstName" className='form-label'>First Name</label>
            <input
              type="text"
              name="firstName"
              id="firstName"
              placeholder='Enter your first name'
              required
              value={formsData.firstName}
              onChange={changeData}
              className='form-input'
            />
          </div>

          <div className='form-control'>
            <label htmlFor="lastName" className='form-label'>Last Name</label>
            <input
              type="text"
              name="lastName"
              id="lastName"
              placeholder='Enter your last name'
              required
              value={formsData.lastName}
              onChange={changeData}
              className='form-input'
            />
          </div>

          <div className="form-control">
            <label htmlFor="username" className='form-label'>Username</label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder='Enter your username'
              required
              value={formsData.username}
              onChange={changeData}
              className='form-input'
            />
          </div>

          <div className='form-control'>
            <label htmlFor="email" className='form-label'>Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder='Enter your email'
              required
              value={formsData.email}
              onChange={changeData}
              className='form-input'
            />
          </div>

          <div className="form-control">
            <label htmlFor="password" className='form-label'>Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder='Enter your password'
              required
              value={formsData.password}
              onChange={changeData}
              className='form-input'
            />
          </div>

          <div className="form-control">
            <label htmlFor="phone" className='form-label'>Phone Number</label>
            <input
              type="tel"
              name="phone"
              id="phone"
              placeholder='Enter your phone number'
              required
              value={formsData.phone}
              onChange={changeData}
              className='form-input'
            />
          </div>

          <div className='form-control'>
            <label htmlFor="country" className='form-label'>Country</label>
            <input
              type="text"
              name="country"
              id="country"
              placeholder='Enter your country'
              required
              value={formsData.country}
              onChange={changeData}
              className='form-input'
            />
          </div>

          <div className='form-control'>
            <label htmlFor="message" className='form-label'>Message</label>
            <textarea
              name="message"
              id="message"
              className='form-input'
              value={formsData.message}
              onChange={changeData}
              placeholder='Add a message '
            ></textarea>
          </div>

          <div className='form-button'>
            <button type='submit' className='btn btn-submit' disabled={loading}>
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </div>

          <div>
            <p>Already have an account?<span><Link to="/login">Login</Link></span></p>
          </div>
        </form>
      </div>
    </>
  )
}

export default SignUp
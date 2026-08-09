import { useState } from 'react'
import "./form.css"
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom";
import Login from './Login';
const SignUp = () => {
  const [formsData, setFormsData] = useState({ firstName: "", lastName: "", username: "", email: "", password: "", message: "", country: "" })
  const changeData = (e) => {
    setFormsData({ ...formsData, [e.target.name]: e.target.value })
  }
  const navigate = useNavigate();
  const[error ,setError]= useState(null)
  async function handlesubmit(e) {
    e.preventDefault()
    const databaseSource = await fetch("http://localhost:3500/api/v1/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formsData),
    });
    const data = await databaseSource.json();
    alert(data.message);
    console.log("submitting:", formsData)
    navigate("/login");
  }

  return (
    <>
        <div className='form-container'>
          <h1 className="form-title">Create Your Account</h1>
          <p className="form-subtitle">
            Join thousands of users and start your journey today.
          </p>
        </div>
        <form action="" method="post" className='auth-form' onSubmit={handlesubmit}>
          <div className='form-control'>
            <label htmlFor="name" className='form-label'>First Name</label>
            <input type="text" name="firstName" id="firstName" placeholder='Enter your first name' required value={formsData.firstName} onChange={changeData} className='form-input' />
          </div>

          <div className='form-control'>
            <label htmlFor="lastname" className='form-label'>LastName</label>
            <input type="text" name="lastName" id="lastname" placeholder='Enter your last name' required value={formsData.lastName} onChange={changeData} className='form-input' />
          </div>
          <div className="form-control">
            <label htmlFor="username" className='form-label'>Username</label>
            <input type="text" name="username" id="username" placeholder='Enter your username' required value={formsData.username} onChange={changeData} className='form-input' />
          </div>
          <div className='form-control'>
            <label htmlFor="email" className='form-label'>Email</label>
            <input type="email" name="email" id="email" placeholder='Enter your email' required value={formsData.email} onChange={changeData} className='form-input' />
          </div>
          <div className="form-control">
            <label htmlFor="password" className='form-label'>Password</label>
            <input type="password" name="password" id="password" placeholder='Enter your password' required value={formsData.password} onChange={changeData} className='form-input' />
          </div>
          {/* <div className="form-control">
          <label htmlFor="confirm-password" className='form-label'>Confirm Password</label>
          <input type="password" name="confirm-password" id="confirm-password" placeholder='Confirm your password' required className='form-input'/>
        </div> */}

          <div className="form-control">
            <label htmlFor="phone" className='form-label'>Phone Number</label>
            <input type="tel" name="phone" id="phone" placeholder='Enter your phone number' required value={formsData.phone} onChange={changeData} className='form-input' />
          </div>
          <div className='form-control'>
            <label htmlFor="country" className='form-label'>Country</label>
            <input type="text" name="country" id="country" placeholder='Enter your country' required value={formsData.country} onChange={changeData} className='form-input' />
          </div>
          <div className='form-control'>
            <label htmlFor="message" className='form-label'>Message</label>
            <textarea name="message" id="message" className='form-input' value={formsData.message} onChange={changeData}></textarea>
          </div>
          <div className='form-button'>
            <button type='submit' className=' btn btn-submit'>Create Account</button>
          </div>
          <div>
            <p>Already have an account?<span><Link to="/login">Login</Link></span></p>
          </div>
        </form>
      
    </>
  )
}

export default SignUp
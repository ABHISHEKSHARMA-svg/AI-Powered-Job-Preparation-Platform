import React from 'react'
import { useNavigate , Link } from "react-router-dom";

const Register = () => {

  const navigate = useNavigate()

  const handlesubmit = (e) =>{
    e.preventDefault()
  }
  return (
     <main>
      <div className="form-container">
        <h1>Register</h1>

        <form onSubmit={handlesubmit}>


          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input type="username" id='username' name='username' placeholder='Enter your username '/>
           </div>


          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input type="email" id='email' name='email' placeholder='Enter email address'/>
           </div>

           <div className="input-group">
            <label htmlFor="password">Pasword</label>
            <input type="password" id='password' name='password' placeholder='Enter password'/>
           </div>


           <button className='button primary-button'>Register</button>



        </form>

        <p>Already have an Account? <Link to={'/login'}>Login</Link></p>
      </div>
    </main>
  )
}

export default Register

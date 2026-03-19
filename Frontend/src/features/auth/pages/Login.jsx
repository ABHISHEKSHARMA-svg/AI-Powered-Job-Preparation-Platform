import React from 'react'
import "../auth.form.scss"
import { useNavigate , Link} from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate();

  const handlesubmit = (e) =>{
    e.preventDefault()
  }




  return (

    <main>
      <div className="form-container">
        <h1>Login</h1>

        <form onSubmit={handlesubmit}>


          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input type="email" id='email' name='email' placeholder='Enter email address'/>
           </div>

           <div className="input-group">
            <label htmlFor="password">Pasword</label>
            <input type="password" id='password' name='password' placeholder='Enter password'/>
           </div>


           <button className='button primary-button'>Login</button>



        </form>

        <p>Don't have an Account? <Link to={'/register'}>Register</Link></p>
      </div>
    </main>
   
  )
}

export default Login

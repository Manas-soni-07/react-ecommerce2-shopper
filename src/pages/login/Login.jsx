import React, { useState } from 'react'
import { Link } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState("");
        const [pass, setPass] = useState("");
         function loginUser(){

         }
  return (
    <div>  
      <div className='login-page'>
        <div className='containerr'>
      <h1 className='title'>Login</h1>

      <div className='formgroup'>
        <label className='label'>Email:</label>
        <input
         className='input'
          type="email"
          name="email"
          placeholder='Enter Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          
        />
        {/* {errors.name && <p className='error'>{errors.name}</p>} */}
      </div>
      <div className='formgroup'>
        <label className='label' >Password:</label>
        <input
          type="password"
          name="pass"
          className='input'
          placeholder='Enter Password'
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          
        />
      </div>
      {/* {errors.name && <p className='error'>{errors.name}</p>} */}
      <button type="button" id='btn' onClick={loginUser} className='sign-btn' >
        Continue
      </button>
    <div className='signup-login'>
     <p>Don't have an account? <span><Link to={"/signup"}>Sign-up</Link></span> </p>
     
     
     </div>
    </div>
    </div>
    </div>
  )
}

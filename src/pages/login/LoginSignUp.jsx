import React, { useState } from 'react'
import './Login.css'
import { Link } from 'react-router-dom';

export default function LoginSignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [errors, setErrors] = useState({}); // State to store validation errors
  const [isChecked, setIsChecked] = useState(false); // State to track checkbox selection

  const validateForm = () => {
    
    let error = {}; // Object to store errors

    if (!name) {
      error.name = 'Name is required';
      alert(error.name)
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      error.email = 'Please enter a valid email address';
      alert(error.email)
    }

    if (!pass || pass.length < 6) {
      error.pass = 'Password must be at least 6 characters long';
      alert(error.pass)
    }

    setErrors(error);
    return Object.keys(error).length === 0; // Return true if no errors
  };

  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
  };

  const saveData = () => {
    let data = { name, email,pass };

    if (validateForm() && isChecked) {
      // Perform form submission logic here (e.g., fetch data)
      fetch("http://localhost:3000/UserData", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })
        .then((res) => res.json())
        .then((result) => {
          console.log(result);
          alert('Form submitted successfully!');
      setName('');
      setEmail('');
      setPass('');
        })
        .catch((error) => {
          console.error("Error:", error);
          alert("Failed to save the record.");
        });
      
    } else {
      console.error('Form validation failed:', errors);
      // Display error messages to the user (if validation fails)
      alert('Please check the terms and conditions and ensure the form is filled correctly');
    }
  };

  return (
    <div className='login-page'>
      <div className='containerr'>
        <h1 className='title'>Signup</h1>
        <div className='formgroup'>
          <label className='lable'>Name:</label>
          <input
            type="text"
            name="name"
            value={name}
            className='input'
            placeholder='Enter Name'
            onChange={(e) => setName(e.target.value)}
          />
          {/* {errors.name && <p className='error'>{errors.name}</p>} */}
        </div>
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
          {/* {errors.email && <p className='error'>{errors.email}</p>} */}
        </div>
        <div className='formgroup'>
          <label className='label'>Password:</label>
          <input
            type="password"
            name="pass"
            className='input'
            placeholder='Enter Password'
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
          {/* {errors.pass && <p className='error'>{errors.pass}</p>} */}
        </div>
        <button type="button" id='btn' onClick={saveData} className='sign-btn' disabled={!isChecked}>
          Continue
        </button>
        <div className='signup-login'>
          <p>
            Already have an account? <span><Link to={"/login"}>Login</Link></span>
          </p>
          <div className="chkbox">
            <input type="checkbox" id='btnCheck' name='' onChange={handleCheckboxChange} />
            <p>By continuing, I agree to the term of use & privacy policy.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

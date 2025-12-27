import React, { useState } from 'react'
import "./CSS/Login.css"

const Login = () => {
  const [state, setState] = useState('Login')
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const signup = async () => {
    try {
      console.log(state);

      let response_data;
      await fetch('http://localhost:4001/signup', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      }).then((response) => response.json().then((data) => response_data = data))

      if (response_data) {
        alert("Regintration success")
      }
      else {
        alert("Registration failed: " + (response_data.message || "Unknown error"));
      }
    }
    catch (error) {
      console.error("Error during registration:", error);
      alert("An error occurred while signing up.");
    }
  }

  const login = async () => {
    try {
      const response = await fetch('http://localhost:4001/login', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const response_data = await response.json();

      // Log thông tin response từ server
      console.log("Server Response:", response_data);

      if (response_data.success) {
        localStorage.setItem('jwt-token', response_data.token);
        localStorage.setItem('user-name', response_data.user_name);
        window.location.replace('/');

      } else {
        alert(response_data.errors);
      }

    } catch (error) {
      console.error("Error during login:", error);
      alert("Something went wrong. Please try again!");
    }
  };


  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className='login'>
      <div className="login-container">
        <h1>{state}</h1>
        <div className="signup-form">
          {state === "Sign Up" ? <input name='name' value={formData.name} onChange={changeHandler} type="text" placeholder='Your name' /> : <></>}
          <input type="email" name='email' value={formData.email} onChange={changeHandler} placeholder='Email address' />
          <input type="password" name='password' value={formData.password} onChange={changeHandler} placeholder='Password' />
          <button onClick={() => { state === "Login" ? login() : signup() }}>{state}</button>
        </div>

        <div className="login-agree">
          <input type="checkbox" name="" id="" />
          <p>I agree to the terms of use & privacy policy</p>
        </div>
        {state === "Sign Up" ? <p className="login-field">You have an acount? <span onClick={() => { setState("Login") }}>Login here</span></p> : <p className="login-field">Create an acount? <span onClick={() => { setState("Sign Up") }} >Click here</span></p>}


      </div>
    </div>
  )
}
export default Login
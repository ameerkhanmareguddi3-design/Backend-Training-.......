import React, { useState } from 'react'
import "./Login.css";
import axios from 'axios';
import { Link } from 'react-router-dom';

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

    const response = await axios.post(
      "http://localhost:5000/Login",
      { email, password }
    );

    console.log(response);

    alert(response.data.message);
  }

  return (
    <div className='main'>

      <div className='login-box'>

        <h1>Login Account</h1>

        <input
          type="text"
          placeholder='Enter your mail'
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />

        <input
          type="password"
          placeholder='Enter your password'
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />

        <button onClick={login}>
          Login
        </button>

        <p>
          Don't have account ?
          <Link to="/Signin"> Signin</Link>
        </p>

      </div>

    </div>
  )
}

export default Login
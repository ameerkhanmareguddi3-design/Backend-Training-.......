import React, { useState } from 'react'
import "./Signin.css";
import axios from 'axios';
import { Link } from 'react-router-dom';

const Signin = () => {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const create = async () => {
    const response = await axios.post(
      "http://localhost:5000/Signin",
      { name, email, password }
    );

    console.log(response);

    if(response){
      alert("Account Successfully Created");
    }
  }

  return (
    <div className='main'>

      <div className='signup-box'>

        <h1>Create Account</h1>

        <input
          type="text"
          placeholder='Enter your name'
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder='Enter your email'
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type='password'
          placeholder='Enter your password'
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={create}>
          Signin
        </button>

        <p>
          Already have an account ?
          <Link to="/Login"> Login</Link>
        </p>

      </div>

    </div>
  )
}

export default Signin
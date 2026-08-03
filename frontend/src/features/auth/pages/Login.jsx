// import React from 'react'
import "../auth.form.scss"
import { useState } from "react"
import {Link, useNavigate} from "react-router"
import { useAuth } from "../hooks/useAuth.js"

const Login = () => {

    const { loading, handleLogin } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault();
       await handleLogin({email, password});
       navigate("/")
    }

    if(loading){
        return (<main><h1>Loading....</h1></main>)
        // return (<main><Home </main>)
    }


  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="Enter email address" 
                    // value={email}
                    onChange={(e) => { setEmail(e.target.value)}}
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input 
                    // value={password}
                    onChange={(e) => { setPassword(e.target.value)}}
                    type="password" id="password" name="password" placeholder="Enter password" />
                </div>

                <button className="btn primary-btn">Login</button>
            </form>

            <p>Don't have an account? <Link to={"/register"}>Register</Link> </p>
            
        </div>
    </main>
  )
}

export default Login

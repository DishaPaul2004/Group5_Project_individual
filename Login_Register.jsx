import React, { useState } from "react";
import './Login_Register.css';

const Login_Register = () => {
    const [action, setAction] = useState("Register");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleRegister = (e) => {
        e.preventDefault();
    };

    const handleLogin = (e) => {
        e.preventDefault();
    };

    return (
        <div className="container">
            <div className="header">
                <div className="text">{action}</div>
                <div className="underline"></div>
            </div>
            <div className="inputs">
                {action=="Login"?<div></div>:
                    <div className="input">
                        <input type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required/>
                    </div>}
                    <div className="input">
                        <input type="email"
                        placeholder="Email ID"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required/>
                    </div>
                    <div className="input">
                        <input type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required/>
                    </div>
                    {action=="Login"?<div></div>:
                    <div className="input">
                        <input type="password" 
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required/>
                    </div>}
            </div>
            {action=="Register"?<div></div>:
            <div className="forgot_password">Forgot Password? <span>Click Here</span></div>}
            <div className="submit_btn">
                <button type="submit" onClick={action=="Login"?{handleLogin}:{handleRegister}}>Submit</button>
            </div>
            <div className="submit_container">
                <div className={action=="Login"?"submit gray":"submit"} onClick={()=>{setAction("Register")}}>Register</div>
                <div className={action=="Register"?"submit gray":"submit"} onClick={()=>{setAction("Login")}}>Log In</div>
            </div>
        </div>
    )
}

export default Login_Register
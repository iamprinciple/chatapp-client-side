import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar';

const Signup = () => {
    const [username, setusername] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [confirmpass, setconfirmpass] = useState("")
    const [error, setError] = useState('')

    const navigate = useNavigate()
    const registerUser = () => {
        console.log(username, email, password, confirmpass);
        axios.post("https://chatapp-server-3kx8.onrender.com/user/signup", { username, email, password, confirmpass })
            .then((res) => {
                console.log(res);
                alert("Signup Successfull")
                navigate("/login")
            }).catch((err) => {
                console.log(err.response.data.message);
                setError(err.response.data.message)
            })
    }

    return (
        <div className='signChange'>
            <Navbar />
            <div className='wrapper'>
                <button id='signbtn'>Sign Up</button>
                <div className='signup'>
                    <div className='d-flex flex-column gap-2 w-100 align-items-center'>
                        <input className='form-contol mt-3 w-75' onChange={(e) => setusername(e.target.value)} type="text" placeholder='Enter Nickname' />
                        <input className='form-contol mt-3 w-75' onChange={(e) => setemail(e.target.value)} type="text" placeholder='Enter Email' />
                        <input className='form-contol mt-3 w-75' onChange={(e) => setpassword(e.target.value)} type="text" placeholder='Enter Password' />
                        <input className='form-contol mt-3 w-75' onChange={(e) => setconfirmpass(e.target.value)} type="text" placeholder='Confirm Password' />
                        <button onClick={registerUser}>Register</button>
                        {error && <p style={{ color: "red", fontSize: "20px" }}>{error}</p>}
                    </div>
                    <strong>Already have an account ? <a id='loginn' href="/login">Log in</a></strong>

                </div>
            </div>
            
        </div>

    )
}

export default Signup
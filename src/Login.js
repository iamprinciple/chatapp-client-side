import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'

const Login = () => {
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [error, setError] = useState("")
    // const [isChanged, setIsChanged] = useState(false);
    const navigate = useNavigate()

    const login = () => {
        if (!email || !password) {
            alert("Input all fields")
            return
        }
        axios.post("https://chatapp-server-3kx8.onrender.com/user/login", { email, password })
            .then((res) => {
                setError("")
                console.log(res.data.message);

                localStorage.setItem("token", res.data.token)
                localStorage.setItem("id", res.data.existingUser._id)
                navigate("/dashboard")

            }).catch((err) => {
                console.log(err.response.data.message);
                setError(err.response.data.message)
            })
    }
    //  const handleChangeBackground = () => {
    //     setIsChanged(!isChanged)
    // }
    return (
        <div className='signChange'>
            <Navbar/>
            <div className='wrapper'>
                <button id='signbtn'>Log In</button>
                <div className='signup'>
                    <div className='d-flex flex-column gap-2 w-100 align-items-center'>
                        <input className='form-contol mt-3 w-75' onChange={(e) => setemail(e.target.value)} type="text" placeholder='Enter Email' />
                        <input className='form-contol mt-3 w-75' onChange={(e) => setpassword(e.target.value)} type="text" placeholder='Enter Password' />
                        <button onClick={login}>Log in</button>
                        {error && <p style={{ color: "red", fontSize: "20px" }}>{error}</p>}
                    </div>
                    <strong>Don't have an account ? <a id='loginn' href="/">Sign Up</a></strong>

                </div>
            </div>

        </div>

    )
}

export default Login
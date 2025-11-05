import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { useNavigate } from 'react-router-dom'
// import Chat from './Chat'

const Dashboard = () => {
    const navigate = useNavigate()
    let token = localStorage.getItem("token")
    let id = localStorage.getItem("id")
    const [user, setUser] = useState([])
    const [allUser, setallUser] = useState([])
    const [loading, setLoading] = useState(true);
    const [isChanged, setIsChanged] = useState(false);
    const [error, setError] = useState('')

    // const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        if (!token || !id) {
            localStorage.removeItem("token")
            localStorage.removeItem("id")
            navigate("/login");
            return;
        }
        axios.get(`https://chatapp-server-3kx8.onrender.com/user/verify/${id}`, {
            headers: {
                "Authorization": `bearer ${token}`
            }
        }).then((res) => {
            // console.log(res.data.currentuser);
            setUser(res.data.currentuser)
            setallUser(res.data.allUsers)
            setLoading(false)

        }).catch((err) => {
            console.log(err.response.data.message);
            setError(err.response.data.message)
            setLoading(false)

            if ([400, 401, 403, 404].includes(err.response?.status)) {
                navigate("/login")
            }
        })
    }, [navigate, token, id])


    const startChat = (oneUser) => {
        console.log(oneUser);

        // setSelectedUser(oneUser)
        navigate(`/chat/${oneUser._id}`)
    }
    const handleChangeBackground = () => {
        setIsChanged(!isChanged)
    }

    return (
        <div className={isChanged ? "new-gradient" : "change"}>
            <Navbar onChangeBackground={handleChangeBackground} isChanged={isChanged} />
            {loading ? (<p>LOADING</p>) : (
                <div className='dash-holder'>
                    <h2>Welcome {user.username}</h2>
                    {error ? (<p style={{textAlign:"center", fontSize:"18px", color:"red", fontWeight:"500"}}>{error}</p>) : (
                        <div className='start-holder'>
                            <h4>Start a chat</h4>
                            <input type="text" placeholder='Search' />
                            <div className='lower'>
                                {allUser.map((oneUser, index) => (
                                    <button onClick={() => startChat(oneUser)} key={index} >
                                        <div className='d-flex flex-column'>
                                            <img src={oneUser.image} alt="" style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
                                            <p>{oneUser.username}</p>
                                        </div>

                                    </button>
                                ))}
                            </div>
                        </div>
                    )}



                </div>



            )}


        </div>
    )
}

export default Dashboard
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import io from 'socket.io-client'
import Navbar from './Navbar'

const socket = io('https://chatapp-server-3kx8.onrender.com')

const Chat = () => {
  const { userId } = useParams()
  let currentUser = localStorage.getItem("id")
  const [user, setUser] = useState([])
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [isChanged, setIsChanged] = useState(false);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    if (!userId || !currentUser) return;

    setLoading(true);

    const fetchUser = axios.get(`https://chatapp-server-3kx8.onrender.com/user/chat/${userId}`);
    const fetchMessages = axios.get(`https://chatapp-server-3kx8.onrender.com/messages/messages/${currentUser}/${userId}`);

    Promise.all([fetchUser, fetchMessages])
      .then(([userRes, msgRes]) => {
        setUser(userRes.data.oneUser);
        setMessages(msgRes.data.allMessages);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error:', err);
        setLoading(false);
      });

    socket.emit('joinRoom', {
      senderId: currentUser,
      receiverId: userId,
    });

    const handleReceive = (message) => {
      setMessages((prev) => [...prev, message]);
    };

    socket.on('receiveMessage', handleReceive);

    return () => {
      socket.off('receiveMessage', handleReceive);
    };
  }, [userId, currentUser]);


  const sendMessage = () => {

    if (text.trim() === '') return
    socket.emit('sendMessage', {
      senderId: currentUser,
      receiverId: userId,
      text,
    });
    setText("")
  }
  const handleChangeBackground = () => {
    setIsChanged(!isChanged)
  }
  return (
    <div className={isChanged ? "new-gradient" : "change"}>
      <Navbar onChangeBackground={handleChangeBackground} isChanged={isChanged} />
      {loading ? (<p>LOADING...</p>) : (
        <div className='chat-holder'>
          <h2>Chat with {user.username}</h2>
          <div className='chat'>
            <div className='msg'>
              {messages.map((msg, i) => (
                <div key={i} style={{textAlign: msg.senderId === currentUser ? 'right' : 'left', marginBottom: '10px', fontSize:"18px", fontWeight:"600"}}>
                  <p>
                    <strong>{msg.senderId === currentUser ? 'You' : user.username}:</strong> {msg.text}
                  </p>
                </div>
              ))}
            </div>
            <div className='sendmsg'>
              <input value={text} onChange={(e) => setText(e.target.value)} type="text" placeholder='Type your message' />
              <button onClick={sendMessage}>Send</button>
            </div>
          </div>
        </div>
      )}


    </div>
  )
}

export default Chat
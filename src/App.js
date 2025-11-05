
import './App.css';
import { Route,Routes} from 'react-router-dom';
import Signup from './Signup';
// import Navbar from './Navbar';
import Login from './Login';
import Dashboard from './Dashboard';
import Chat from './Chat';


function App() {
  return (
    <div>
      {/* <Navbar/> */}
      <Routes>
        <Route path='/' element = {<Signup/>}/>
        <Route path='/login' element = {<Login/>}/>
        
        <Route path='/dashboard' element = {<Dashboard/>}/>
        <Route path='/chat/:userId' element = {<Chat/>}/>
      </Routes>
    </div>
  );
}

export default App;

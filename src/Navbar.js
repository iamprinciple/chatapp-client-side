import React from 'react'
import { useLocation } from 'react-router-dom'


const Navbar = ({ onChangeBackground, isChanged }) => {
  const location = useLocation()
  // console.log(location.pathname);

  return (
    // <div>
    <nav className={isChanged ? "nav-new" : "nav-default"}>
      <div className='nav-hold'>
        <h3>Principle Chat</h3>
        <div>
          <button id='menu' className={(location.pathname === '/' || location.pathname === '/login') ? 'd-none' : 'nav-link'}>
            <span class="material-symbols-outlined">menu</span>
            <div className='menudrop'>
              <button>Profile</button>
              <button>Log Out</button>
              <button className={(location.pathname === '/' || location.pathname === '/login') ? 'd-none' : 'nav-link'} onClick={onChangeBackground}>Change bg</button>
            </div>
          </button>


        </div>
      </div>


    </nav>
    // </div>
  )
}

export default Navbar
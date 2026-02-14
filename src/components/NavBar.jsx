import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function NavBar(){
  const navigate = useNavigate()

  function onLogout(){
    // clear auth token if present (placeholder)
    localStorage.removeItem('authToken')
    navigate('/login')
  }

  return (
    <div className="navbar">
      <div style={{fontWeight:800}}>Pulse Link</div>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/devices">Devices</Link>
        <Link to="/users">Users</Link>
        <Link to="/subscribers">Subscribers</Link>
        <Link to="/assignments">Assignments</Link>
        <Link to="/register">Register</Link>
      </div>
      <div style={{marginLeft:'auto'}} className="actions">
        <button className="btn" onClick={()=>navigate('/login')}>Sign in</button>
        <button style={{background:'#ef4444'}} className="btn" onClick={onLogout}>Logout</button>
      </div>
    </div>
  )
}

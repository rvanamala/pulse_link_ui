import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/NavBar'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Devices from './pages/Devices'
import Users from './pages/Users'
import Subscribers from './pages/Subscribers'
import Assignments from './pages/Assignments'

function App(){
  return (
    <div>
      <div className="container">
        <NavBar />
        <div style={{marginTop:16}}>
          <Routes>
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/devices" element={<Devices/>} />
            <Route path="/users" element={<Users/>} />
            <Route path="/subscribers" element={<Subscribers/>} />
            <Route path="/assignments" element={<Assignments/>} />
            <Route path="/" element={<Dashboard/>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App

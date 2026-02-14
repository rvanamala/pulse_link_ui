import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { post } from '../services/api'

export default function Login(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    setError(null)
    try{
      const data = await post('/auth/login', { username, password })
      if(data?.token) localStorage.setItem('authToken', data.token)
      navigate('/')
    }catch(err){
      setError(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="card" style={{maxWidth:480, margin:'20px auto'}}>
      <h2>Sign in</h2>
      <form onSubmit={onSubmit}>
        <div style={{marginBottom:8}}>
          <label className="muted">Username</label>
          <input value={username} onChange={e=>setUsername(e.target.value)} style={{width:'100%',padding:8,marginTop:6}} />
        </div>
        <div style={{marginBottom:8}}>
          <label className="muted">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:8,marginTop:6}} />
        </div>
        {error && <div style={{color:'#ef4444',marginBottom:8}}>{error}</div>}
        <div style={{display:'flex',gap:8}}>
          <button className="btn" type="submit">Sign in</button>
        </div>
      </form>
    </div>
  )
}

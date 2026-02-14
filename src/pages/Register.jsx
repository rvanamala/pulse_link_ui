import React, {useState} from 'react'
import { post } from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState(null)
  const navigate = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    try{
      await post('/auth/register', { username, email, password })
      setMsg('Registration successful — please sign in')
      setTimeout(()=>navigate('/login'), 1200)
    }catch(err){
      setMsg(err?.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="card" style={{maxWidth:480, margin:'20px auto'}}>
      <h2>Create account</h2>
      <form onSubmit={onSubmit}>
        <div style={{marginBottom:8}}>
          <label className="muted">Username</label>
          <input value={username} onChange={e=>setUsername(e.target.value)} style={{width:'100%',padding:8,marginTop:6}} />
        </div>
        <div style={{marginBottom:8}}>
          <label className="muted">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:8,marginTop:6}} />
        </div>
        <div style={{marginBottom:8}}>
          <label className="muted">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:8,marginTop:6}} />
        </div>
        {msg && <div style={{color:'#064e3b',marginBottom:8}}>{msg}</div>}
        <div style={{display:'flex',gap:8}}>
          <button className="btn" type="submit">Create</button>
        </div>
      </form>
    </div>
  )
}

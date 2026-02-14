import React, {useEffect, useState} from 'react'
import { get, post, del } from '../services/api'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import mapApiError from '../utils/errorMapper'

export default function Users(){
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [creating, setCreating] = useState(false)
  const [msg, setMsg] = useState(null)
  const [error, setError] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [targetDelete, setTargetDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function load(){
    setLoading(true)
    try{
      const d = await get('/users')
      setUsers(d||[])
    }catch(e){
      // ignore for now
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{ load() },[])

  async function createUser(e){
    e && e.preventDefault()
    setError(null)
    setMsg(null)
    if(!username || !email || !password){
      setError('All fields are required')
      return
    }
    setCreating(true)
    try{
      await post('/users', { username, email, password })
      setMsg('User created')
      setUsername(''); setEmail(''); setPassword('')
      setShowForm(false)
      setModalOpen(false)
      await load()
    }catch(err){
      setError(mapApiError(err) || 'Failed to create user')
    }finally{
      setCreating(false)
    }
  }

  async function requestDelete(user){
    setTargetDelete(user)
    setConfirmOpen(true)
  }

  async function confirmDelete(){
    if(!targetDelete) return
    setDeleting(true)
    try{
      await del(`/users/${targetDelete.id || targetDelete._id}`)
      setMsg('User deleted')
      setConfirmOpen(false)
      setTargetDelete(null)
      await load()
    }catch(err){
      setError(mapApiError(err) || 'Failed to delete user')
    }finally{
      setDeleting(false)
    }
  }

  return (
    <div className="card">
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <h2>Users</h2>
        <div style={{display:'flex',gap:8}}>
          <button className="btn" onClick={()=>setShowForm(s=>!s)}>{showForm? 'Cancel':'Add user'}</button>
        </div>
      </div>

      {showForm && (
        <Modal open={modalOpen} title="Create user" onClose={()=>{ setModalOpen(false); setShowForm(false); setError(null) }}>
          <form onSubmit={createUser} style={{marginTop:6,marginBottom:6}}>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
            <div>
              <label className="muted">Username</label>
              <input value={username} onChange={e=>setUsername(e.target.value)} style={{width:'100%',padding:8,marginTop:6}} />
            </div>
            <div>
              <label className="muted">Email</label>
              <input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:8,marginTop:6}} />
            </div>
            <div style={{gridColumn:'1 / -1'}}>
              <label className="muted">Password</label>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:8,marginTop:6}} />
            </div>
          </div>
          {error && <div style={{color:'#ef4444',marginTop:8}}>{error}</div>}
          {msg && <div style={{color:'#064e3b',marginTop:8}}>{msg}</div>}
          <div style={{marginTop:12}}>
            <button className="btn" type="submit" disabled={creating}>{creating? 'Creating…':'Create user'}</button>
          </div>
        </form>
        </Modal>
      )}

      {loading && <div className="muted">Loading…</div>}
      <table className="table" style={{marginTop:12}}>
        <thead><tr><th>ID</th><th>Username</th><th>Email</th></tr></thead>
        <tbody>
          {users.length===0 && <tr><td colSpan={4} className="muted">No users</td></tr>}
          {users.map(u=> (
            <tr key={u.id||u._id}>
              <td>{u.id||u._id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td className="actions">
                <button className="btn" onClick={()=>requestDelete(u)} style={{background:'#ef4444'}}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ConfirmDialog open={confirmOpen} title="Delete user?" message={`Delete ${targetDelete?.username || targetDelete?.email || ''}? This action cannot be undone.`} onCancel={()=>setConfirmOpen(false)} onConfirm={confirmDelete} confirming={deleting} />
    </div>
  )
}

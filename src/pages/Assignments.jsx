import React, {useEffect, useState} from 'react'
import { get } from '../services/api'

export default function Assignments(){
  const [items, setItems] = useState([])
  useEffect(()=>{ get('/assignments').then(d=>setItems(d||[])).catch(()=>{}) },[])

  return (
    <div className="card">
      <h2>User-Device Assignments</h2>
      <table className="table">
        <thead><tr><th>User ID</th><th>Device ID</th><th>Created</th></tr></thead>
        <tbody>
          {items.length===0 && <tr><td colSpan={3} className="muted">No assignments</td></tr>}
          {items.map(a=> <tr key={`${a.userId}-${a.deviceId}`}><td>{a.userId}</td><td>{a.deviceId}</td><td className="muted">{a.createdAt||'-'}</td></tr>)}
        </tbody>
      </table>
    </div>
  )
}

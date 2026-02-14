import React, {useEffect, useState} from 'react'
import { get } from '../services/api'

export default function Subscribers(){
  const [items, setItems] = useState([])
  useEffect(()=>{ get('/subscribers').then(d=>setItems(d||[])).catch(()=>{}) },[])

  return (
    <div className="card">
      <h2>Subscribers</h2>
      <table className="table">
        <thead><tr><th>ID</th><th>Phone</th><th>Name</th></tr></thead>
        <tbody>
          {items.length===0 && <tr><td colSpan={3} className="muted">No subscribers</td></tr>}
          {items.map(s=> <tr key={s.id||s._id}><td>{s.id||s._id}</td><td>{s.phone}</td><td>{s.name||'-'}</td></tr>)}
        </tbody>
      </table>
    </div>
  )
}

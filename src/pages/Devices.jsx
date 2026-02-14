import React, {useEffect, useState} from 'react'
import { get } from '../services/api'

export default function Devices(){
  const [devices, setDevices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    let mounted = true
    get('/devices').then(d=>{ if(mounted){ setDevices(d || []); setLoading(false)} }).catch(e=>{ setError('Failed to load'); setLoading(false) })
    return ()=>mounted=false
  },[])

  return (
    <div className="card">
      <h2>Devices</h2>
      {loading && <div className="muted">Loading…</div>}
      {error && <div style={{color:'#ef4444'}}>{error}</div>}
      {!loading && !error && (
        <table className="table">
          <thead>
            <tr><th>ID</th><th>MAC</th><th>Name</th><th>Status</th></tr>
          </thead>
          <tbody>
            {devices.length===0 && <tr><td colSpan={4} className="muted">No devices</td></tr>}
            {devices.map(d=> (
              <tr key={d.id||d._id}>
                <td>{d.id||d._id}</td>
                <td>{d.mac}</td>
                <td>{d.name || '-'}</td>
                <td className="muted">{d.status || 'unknown'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

import React from 'react'

export default function ConfirmDialog({open, title, message, onCancel, onConfirm, confirming}){
  if(!open) return null
  return (
    <div style={{position:'fixed',inset:0,background:'rgba(2,6,23,0.35)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:70}}>
      <div style={{background:'#fff',padding:18,borderRadius:10,width:420,boxShadow:'0 8px 32px rgba(2,6,23,0.18)'}}>
        <h3 style={{margin:0}}>{title || 'Confirm'}</h3>
        <p style={{color:'#111827'}}>{message}</p>
        <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:12}}>
          <button onClick={onCancel} style={{padding:'8px 12px',borderRadius:6,border:'1px solid #e5e7eb',background:'#fff'}}>Cancel</button>
          <button onClick={onConfirm} style={{padding:'8px 12px',borderRadius:6,background:'#ef4444',color:'#fff',border:'none'}}>{confirming? 'Deleting…':'Delete'}</button>
        </div>
      </div>
    </div>
  )
}

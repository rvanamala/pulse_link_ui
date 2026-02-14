import React, {useEffect} from 'react'

export default function Modal({open, title, onClose, children}){
  useEffect(()=>{
    function onKey(e){ if(e.key==='Escape') onClose && onClose() }
    if(open) document.addEventListener('keydown', onKey)
    return ()=>document.removeEventListener('keydown', onKey)
  },[open,onClose])

  if(!open) return null

  return (
    <div style={backdropStyle} role="dialog" aria-modal="true">
      <div style={modalStyle}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <h3 style={{margin:0}}>{title}</h3>
          <button onClick={onClose} aria-label="Close" style={closeBtnStyle}>✕</button>
        </div>
        <div style={{marginTop:12}}>{children}</div>
      </div>
    </div>
  )
}

const backdropStyle = {
  position:'fixed',inset:0,background:'rgba(2,6,23,0.4)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:60
}

const modalStyle = {
  background:'#fff',padding:18,borderRadius:10,width:'min(720px,95%)',boxShadow:'0 8px 32px rgba(2,6,23,0.18)'
}

const closeBtnStyle = {background:'transparent',border:'none',fontSize:18,cursor:'pointer'}

import React, { useEffect } from 'react'
export default function Modal({ isOpen, onClose, children }){
  useEffect(()=>{
    if(!isOpen) return
    function onKey(e){ if(e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return ()=>document.removeEventListener('keydown', onKey)
  },[isOpen,onClose])
  if(!isOpen) return null
  return (<div className='modal-overlay' onClick={onClose}><div className='modal' onClick={e=>e.stopPropagation()}>{children}<div style={{marginTop:12,textAlign:'right'}}><button onClick={onClose}>Close</button></div></div></div>)
}

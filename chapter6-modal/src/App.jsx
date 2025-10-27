import React, { useState } from 'react'
import Modal from './components/Modal'
export default function App(){
  const [isOpen,setIsOpen] = useState(false)
  return (<div style={{padding:16}}><h1>Modal (Ch6)</h1><button onClick={()=>setIsOpen(true)}>Open Modal</button><Modal isOpen={isOpen} onClose={()=>setIsOpen(false)}><p>This is modal content. Press Escape to close.</p></Modal></div>)
}

import React, { useState } from 'react'
function validateEmail(email){ return /^\S+@\S+\.\S+$/.test(email) }
export default function RegisterForm(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [confirm,setConfirm]=useState(''); const [errors,setErrors]=useState({})
  function handleSubmit(e){
    e.preventDefault()
    const newErrors = {}
    if(!validateEmail(email)) newErrors.email = 'Email không hợp lệ.'
    if(password.length < 8) newErrors.password = 'Mật khẩu phải >= 8 ký tự.'
    if(password !== confirm) newErrors.confirm = 'Mật khẩu xác nhận không khớp.'
    setErrors(newErrors)
    if(Object.keys(newErrors).length === 0){
      alert('Đăng ký thành công!')
      setEmail(''); setPassword(''); setConfirm('')
    }
  }
  return (
    <form onSubmit={handleSubmit} className="card">
      <div><label>Email</label><br/><input value={email} onChange={e=>setEmail(e.target.value)} /><div className='error'>{errors.email}</div></div>
      <div style={{marginTop:8}}><label>Mật khẩu</label><br/><input type='password' value={password} onChange={e=>setPassword(e.target.value)} /><div className='error'>{errors.password}</div></div>
      <div style={{marginTop:8}}><label>Xác nhận Mật khẩu</label><br/><input type='password' value={confirm} onChange={e=>setConfirm(e.target.value)} /><div className='error'>{errors.confirm}</div></div>
      <div style={{marginTop:10}}><button className='button' type='submit'>Submit</button></div>
    </form>
  )
}

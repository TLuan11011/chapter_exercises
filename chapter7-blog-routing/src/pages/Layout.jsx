import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
export default function Layout(){ const active = ({isActive})=> isActive? 'navlink active':'navlink'; return (<div><header className='header'><NavLink to='/' className={active}>Home</NavLink><NavLink to='/about' className={active}>About</NavLink></header><Outlet/></div>) }

import React from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Home from './pages/Home'
import Navbar from './pages/Navbar'
export default function App(){ return (<ThemeProvider><div style={{padding:16}}><Navbar/><Home/></div></ThemeProvider>) }

import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
export default function Home(){ const { theme } = useContext(ThemeContext); return (<div><h1>Home (Theme: {theme})</h1><p>Thay đổi theme sẽ đổi nền.</p></div>) }

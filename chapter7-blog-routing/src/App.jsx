import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './pages/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import PostDetailPage from './pages/PostDetailPage'
export default function App(){ return (<Routes><Route path='/' element={<Layout/>}><Route index element={<HomePage/>} /><Route path='about' element={<AboutPage/>} /><Route path='post/:postId' element={<PostDetailPage/>} /></Route></Routes>) }

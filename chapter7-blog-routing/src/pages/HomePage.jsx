import React from 'react'
const posts = [{id:'1',title:'Bài viết 1'},{id:'2',title:'Bài viết 2'},{id:'3',title:'Bài viết 3'}]
export default function HomePage(){ return (<div className='card'><h1>Home</h1><ul>{posts.map(p=> <li key={p.id}><a href={'/post/'+p.id}>{p.title}</a></li>)}</ul></div>) }

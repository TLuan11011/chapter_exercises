import React from 'react'
import { useParams } from 'react-router-dom'
const posts = { '1':{title:'Bài viết 1', body:'Nội dung 1'}, '2':{title:'Bài viết 2', body:'Nội dung 2'}, '3':{title:'Bài viết 3', body:'Nội dung 3'} }
export default function PostDetailPage(){ const { postId } = useParams(); const post = posts[postId]; if(!post) return <div className='card'>Không tìm thấy bài viết.</div>; return (<div className='card'><h2>{post.title}</h2><p>{post.body}</p></div>) }

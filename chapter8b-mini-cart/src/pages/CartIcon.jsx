import React from 'react'
import { useSelector } from 'react-redux'
export default function CartIcon(){ const count = useSelector(s=>s.cart.items.length); return (<div className='card'><h3>Cart</h3><div>🛒 {count}</div></div>) }

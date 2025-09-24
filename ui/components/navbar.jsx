'use client'

import {React, useState} from 'react'
import Link from 'next/link'

export default function Navbar({setIsFormOpen}) {
    const navLinks= [{text:"Home", url:"#"},{text:"Amout Me", url:"#"},]
  return (
    <div className='w-fit flex items-center gap-12 py-3'>
        {navLinks.map(navLink=>(
          <Link href={`${navLink.url}`} key={navLink.text} className=''>{navLink.text}</Link>

        ))}

        <button onClick={()=>setIsFormOpen((prev)=> !prev)} className="cursor-pointer">Add Blog</button>
    </div>
  )
};
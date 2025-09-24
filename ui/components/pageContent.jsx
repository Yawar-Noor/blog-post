'use client'

import { React, useState } from 'react'
import Link from 'next/link'
import Form from './form'
import Navbar from "./navbar";

export default function PageContent({ posts }) {
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <>
            {isFormOpen ? (<Form setIsFormOpen={setIsFormOpen} />) :
                (<>
                    <header className="w-full flex items-center justify-between">
                        <span>Yawar Codes</span>
                        <Navbar setIsFormOpen={setIsFormOpen} />
                    </header>

                    <div className="h-screen flex justify-center items-center">
                        <h1>Yawar Noor's </h1>

                    </div>

                        <ul className="min-h-screen max-w-screen flex-wrap gap-2 flex">
                            {posts.map((post) => (
                                <li key={post.id} className="flex flex-col justify-end h-70 w-[calc(25%-6px)] border border-black/50 rounded p-2">
                                    <Link href={`/posts/${post.id}`} className="">
                                        <h3 className="text-lg font-bold">{post.title}</h3>
                                        <p className="truncate">{post.body}</p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                </>

                )
            }

        </>
    )
}


'use client'

import { React, useState } from 'react'
import Form from '@/ui/components/form';
// import { updatePost, deletePost } from '@/app/actions';

export default function PageClient({ post }) {

    const [isEditingFormOpen, setIsEditingFormOpen] = useState(false)

    return (
        <article className=' py-4 h-screen'>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
            {!isEditingFormOpen ? <button onClick={() => {
                setIsEditingFormOpen(prev => prev = true);
            }} className="font-medium text-white bg-gray-800 px-4 py-1 rounded-lg cursor-pointer" >Edit Post</button> : <Form variant='edit' post={post} setIsEditingFormOpen={setIsEditingFormOpen} />}
        </article>
    )
};


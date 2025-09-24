// app/posts/[id]/page.tsx
import { sql } from '@/lib/db';
// import { updatePost, deletePost } from '@/app/actions';
import Form from '@/ui/components/form';
import PageClient from '@/ui/components/page-client';


export default async function Post({ params }) {
  // Fetch the current post
  const [post] = await sql`SELECT id, title, body FROM posts WHERE id = ${params.id}`;

  return <PageClient post={post}/>
    // <article className='py-4 h-screen border'>
      {/* <h1>{post.title}</h1>
      <p>{post.body}</p> */}

      {/* {isEditingFormOpen ? <button onClick={()=>{
        setIsEditingFormOpen(prev => prev = true);
      }}></button> :
        <Form />} */}
      {/* Edit Form */}
      {/* <form action={updatePost} className='flex flex-1 flex-col gap-2'>
        <input type="hidden" name="id" value={post.id} className='border'/>

        <label htmlFor="postTitle">Edit Title</label>
        <input type="text" name="title" defaultValue={post.title} id='postTitle' placeholder="Title" className='min-h-10 h-10 border border-black/50 rounded p-2'/>

        <label htmlFor="postBody">Edit Body</label>
        <textarea name="body" defaultValue={post.body} id='postBody' placeholder="Body" className=' flex-1 border border-black/50 rounded p-2'/>
        <button type="submit">Update Post</button>
      </form> */}
      {/* Delete Form */}
      {/* <form action={deletePost} className=''>
        <input type="hidden" name="id" value={post.id} />
        <button type="submit">Delete Post</button>
      </form> */}

    // </article>
}

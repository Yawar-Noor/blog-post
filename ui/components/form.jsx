import { React } from 'react'
import { createPost, updatePost, deletePost } from "@/app/actions";

export default function Form({ variant = 'main', post, setIsEditingFormOpen, setIsFormOpen }) {

  return (
    <form action={variant === 'edit' ? updatePost : createPost} className={`flex flex-col border absolute inset-0 bg-white px-6 py-4 gap-3`} onSubmit={() => {
      variant === 'edit' ? setIsEditingFormOpen(prev => prev = false) :
        setIsFormOpen(prev => prev = false);
    }}>
      {variant === 'edit' && (
        <input type="hidden" name="id" value={post?.id} />
      )}
      <input name="title" placeholder="Title" defaultValue={post?.title} className="min-h-10 h-10 border border-black/50 rounded p-2 focus:outline-none" required />
      <textarea name="body" placeholder="Body" defaultValue={post?.body} className="flex-1 border border-black/50 rounded p-2 focus:outline-none" required />
      <div className="flex gap-2 w-full justify-center">

        <button className="font-medium text-white bg-gray-800 px-4 py-1 rounded-lg cursor-pointer" onClick={() => {
          variant === 'edit' ? setIsEditingFormOpen(prev => prev = false) :
            setIsFormOpen(prev => prev = false);
        }} >Cancel</button>
        {variant === 'edit' && <button className="font-medium text-white bg-gray-800 px-4 py-1 rounded-lg cursor-pointer" onClick={async () => {
          await deletePost(post?.id);
          
        }} >Delete Post</button>}
        <button type="submit" className="font-medium text-white bg-gray-800 px-4 py-1 rounded-lg cursor-pointer"  >{`${variant === 'edit' ? 'Update Post' : 'Add Post'}`}</button>
      </div>
    </form>
  )
}
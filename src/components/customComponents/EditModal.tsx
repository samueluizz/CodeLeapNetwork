import { motion } from 'motion/react';
import { useState } from 'react';
import { usePostContext } from '../../context/Post/usePostContext';
import type { Post } from '../../context/Post/type';

interface EditModalProps {
  post: Post;
  onClose: () => void;
}

export default function EditModal({ post, onClose }: EditModalProps) {
  const { editPost } = usePostContext();
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSave() {
    setIsLoading(true);
    try {
      await editPost(post.id, { title, content });
      onClose();
    } catch (err) {
      console.error('Failed to edit post:', err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      className='fixed inset-0 bg-black/40 flex items-center justify-center'
    >
      <div className='bg-white dark:bg-gray-800 p-6 rounded-xl w-full max-w-md'>
        <h2 className='font-bold text-lg mb-4'>Edit item</h2>
        <input
          className='border w-full rounded p-2 mb-2'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className='border w-full rounded p-2 mb-4'
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className='flex justify-end gap-2'>
          <button onClick={onClose} className='border px-4 py-1 rounded-xl'>
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isLoading}
            className='bg-green-500 text-white px-4 py-1 rounded-xl disabled:opacity-50'
          >
            {isLoading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

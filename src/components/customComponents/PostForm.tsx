import { useState } from 'react';
import { usePostContext } from '../../context/Post/usePostContext';
import { motion } from 'motion/react';

export default function PostForm() {
  const { addPost, userName } = usePostContext();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isDisabled = title.trim() === '' || content.trim() === '' || !userName;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isDisabled) return;

    setLoading(true);
    setError(null);

    try {
      await addPost({ username: userName!, title, content });
      setTitle('');
      setContent('');
    } catch (error) {
      setError('Failed to create post.' + error);
    } finally {
      setLoading(false);
    }
  }

  if (!userName)
    return (
      <p className='text-red-600'>
        Please set a username before creating posts.
      </p>
    );

  return (
    <form
      onSubmit={handleSubmit}
      className='bg-white dark:bg-black p-4 rounded-xl shadow dark:shadow-gray-700 flex flex-col gap-2'
    >
      <label className='font-semibold'>Title</label>
      <input
        className='border border-[#020202] dark:border-[#333] dark:bg-[#1a1a1a] p-2'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={loading}
      />

      <label className='font-semibold'>Content</label>
      <textarea
        className='border border-[#020202] dark:border-[#333] dark:bg-[#1a1a1a] p-2'
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={loading}
      />

      <motion.button
        whileHover={isDisabled ? { scale: undefined } : { scale: 1.2 }}
        disabled={isDisabled || loading}
        className='bg-[#123524] cursor-pointer text-white px-4 py-2 
        rounded self-end mt-2 disabled:opacity-50 transition-opacity duration-200'
      >
        {loading ? 'Submitting...' : 'Submit'}
      </motion.button>

      {error && <p className='text-red-600 mt-2'>{error}</p>}
    </form>
  );
}

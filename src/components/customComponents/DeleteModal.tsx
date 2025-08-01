import type { Post } from '../../context/Post/type';
import { usePostContext } from '../../context/Post/usePostContext';
import { useState } from 'react';
import { motion } from 'motion/react';

interface DeleteModalProps {
  postId: Post['id'];
  onClose: () => void;
}

export default function DeleteModal({ postId, onClose }: DeleteModalProps) {
  const { deletePost } = usePostContext();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    setIsDeleting(true);
    try {
      await deletePost(postId);
      onClose();
    } catch (err) {
      console.error('Failed to delete post:', err);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      className='fixed inset-0 bg-black/40 flex items-center justify-center'
    >
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0 }}
        className='bg-white dark:bg-gray-800 p-6 rounded-xl shadow'
      >
        <p className='mb-4 font-semibold'>
          Are you sure you want to delete this item?
        </p>
        <div className='flex justify-end gap-2'>
          <button onClick={onClose} className='px-3 py-1 rounded-xl border'>
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className='px-3 py-1 rounded-xl bg-red-500 text-white disabled:opacity-50'
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

import { useState } from 'react';
import { usePostContext } from '../../context/Post/usePostContext';
import EditModal from './EditModal';
import DeleteModal from './DeleteModal';
import type { Post } from '../../context/Post/type';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';
import { AnimatePresence, motion } from 'motion/react';

interface PostItemProps {
  post: Post;
}

export default function PostItem({ post }: PostItemProps) {
  const { userName } = usePostContext();
  const isOwner = post.username === userName;
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className='bg-white dark:bg-black rounded-xl shadow dark:shadow-gray-700'
    >
      <header className='flex justify-between items-center bg-[#123524] p-4 rounded-t-xl text-white'>
        <span className='font-bold text-lg'>{post.title}</span>
        {isOwner && (
          <div className='space-x-5'>
            <motion.button
              whileTap={{ y: 1 }}
              onClick={() => setShowEdit(true)}
            >
              <FaEdit size={20} />
            </motion.button>
            <motion.button
              whileTap={{ y: 1 }}
              onClick={() => setShowDelete(true)}
            >
              <FaTrashAlt size={20} />
            </motion.button>
          </div>
        )}
      </header>
      <div className='p-4'>
        <p className='text-sm text-gray-500 dark:text-white'>
          @{post.username} · {new Date(post.created_datetime).toLocaleString()}
        </p>
        <p className='mt-2'>{post.content}</p>

        <AnimatePresence>
          {showEdit && (
            <EditModal post={post} onClose={() => setShowEdit(false)} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showDelete && (
            <DeleteModal
              postId={post.id}
              onClose={() => setShowDelete(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

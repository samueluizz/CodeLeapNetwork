import PostForm from './PostForm';
import PostList from './PostList';
import { motion } from 'motion/react';
import { useAuthContext } from '../../context/Auth/useAuthContext';
import { ThemeToggle } from './ThemeToggle';

export default function MainScreen() {
  const { logout, userName } = useAuthContext();
  const handleLogout = () => {
    logout();
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className='max-w-5xl mx-auto rounded-xl bg-gray-50 dark:bg-gray-950 shadow-lg shadow-[#123524] dark:shadow-gray-700 overflow-hidden'
    >
      <header className='bg-[#123524]  p-4 flex items-center justify-around'>
        <h1 className='text-white text-xl font-bold'>CodeLeap Network</h1>
        <motion.div className='flex justify-end gap-4'>
          <ThemeToggle />
          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.1 }}
            className='bg-red-700 rounded-xl p-2 text-white font-bold cursor-pointer'
          >
            Logout
          </motion.button>
        </motion.div>
      </header>

      <div className='w-full p-4 flex flex-col gap-4'>
        <h1 className='flex items-center justify-center text-2xl font-bold text-gray-800 dark:text-white'>
          Welcome @{userName}
        </h1>
        <section className='my-4 '>
          <PostForm />
        </section>

        <section>
          <PostList />
        </section>
      </div>
    </motion.div>
  );
}

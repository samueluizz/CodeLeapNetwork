import { useState } from 'react';
import { usePostContext } from '../../context/Post/usePostContext';
import { useAuthContext } from '../../context/Auth/useAuthContext';

export default function SignUpModal() {
  const [input, setInput] = useState('');
  const { setUserName } = usePostContext();
  const { login } = useAuthContext();

  const handleSubmit = () => {
    const trimmedName = input.trim();
    if (trimmedName) {
      setUserName(trimmedName);
      login(trimmedName);
    }
  };

  const isDisabled = input.trim() === '';

  return (
    <div className='fixed inset-0 bg-black/60 flex items-center justify-center z-50'>
      <div className='bg-white dark:bg-gray-800 w-full max-w-sm rounded-xl shadow-lg p-6'>
        <h2 className='text-xl font-bold mb-4'>Welcome to CodeLeap Network!</h2>

        <label className='block mb-1 font-medium' htmlFor='username'>
          Please enter your username
        </label>
        <input
          id='username'
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className='w-full border border-gray-300 rounded px-3 py-2 focus:outline-none 
          focus:ring focus:border-[#123524] mb-4'
        />

        <button
          type='button'
          disabled={isDisabled}
          onClick={handleSubmit}
          className='w-full bg-[#123524] hover:bg-[#123524]/60 text-white font-semibold py-2 
          px-4 rounded disabled:opacity-50 transition-opacity duration-200'
        >
          Enter
        </button>
      </div>
    </div>
  );
}

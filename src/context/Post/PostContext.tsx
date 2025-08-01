import { createContext } from 'react';
import type { PostContextType } from './type';

export const PostContext = createContext<PostContextType | null>(null);

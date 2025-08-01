import React, { useState, useEffect, useContext } from 'react';
import type { Post } from './type';
import * as api from '../../services/api';
import { PostContext } from './PostContext';
import { AuthContext } from '../Auth/AuthContext';

export function PostProvider({ children }: { children: React.ReactNode }) {
  const auth = useContext(AuthContext);
  const [userName, setUserName] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (auth?.userName) {
      setUserName(auth.userName);
    }
  }, [auth?.userName]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await api.getPosts();
        setPosts(data);
      } catch (e) {
        setError('Failed to fetch posts. ' + e);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const addPost = async (post: Omit<Post, 'id' | 'created_datetime'>) => {
    const newPost = await api.createPost(post);
    setPosts((prev) => [newPost, ...prev]);
  };

  const deletePost = async (id: string | number) => {
    await api.deletePost(Number(id));
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  const editPost = async (
    id: string | number,
    data: { title: string; content: string },
  ) => {
    try {
      const updated = await api.editPost(String(id), data);
      setPosts((prev) =>
        prev.map((post) => (post.id === updated.id ? updated : post)),
      );
    } catch (error) {
      console.error('Erro ao editar post:', error);
      throw error;
    }
  };

  return (
    <PostContext.Provider
      value={{
        userName,
        setUserName,
        posts,
        loading,
        error,
        addPost,
        deletePost,
        editPost,
      }}
    >
      {children}
    </PostContext.Provider>
  );
}

import { usePostContext } from '../../context/Post/usePostContext';
import PostItem from './PostItem';

export default function PostList() {
  const { posts, loading, error } = usePostContext();

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p className='text-red-600'>Error: {error}</p>;
  if (posts.length === 0) return <p>No posts found.</p>;

  return (
    <div className='space-y-4 w-full bg-transparent'>
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}

export type Post = {
  id: number;
  title: string;
  content: string;
  username: string;
  created_datetime: string;
};

export type NewPost = Omit<Post, 'id' | 'created_datetime'>;

export type PostContextType = {
  userName: string;
  setUserName: (name: string) => void;
  posts: Post[];
  loading: boolean;
  error: string | null;
  addPost: (post: NewPost) => Promise<void>;
  deletePost: (id: string | number) => Promise<void>;
  editPost: (
    id: string | number,
    data: Omit<NewPost, 'username'>,
  ) => Promise<void>;
};

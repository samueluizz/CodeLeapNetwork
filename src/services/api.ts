const API_URL = 'https://dev.codeleap.co.uk/careers/';

export async function getPosts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data.results;
}

export async function createPost(post: {
  title: string;
  content: string;
  username: string;
}) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post),
  });

  if (!res.ok) {
    throw new Error('Failed to create post');
  }

  return await res.json();
}

export async function deletePost(id: number) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    throw new Error('Failed to delete post');
  }

  return true;
}

export async function editPost(
  id: string,
  post: { title: string; content: string },
) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post),
  });

  if (!res.ok) {
    throw new Error('Failed to edit post');
  }

  return await res.json();
}

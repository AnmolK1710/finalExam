import { useState, useEffect } from 'react';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error('Failed to fetch posts');
        const data = await response.json();
        setPosts(data.slice(0, 5)); // Show first 5 posts
      } catch (err) {
        setError(err.message);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="border p-4 rounded-lg shadow-md max-w-md mx-auto mt-6">
      <h2 className="text-xl font-bold mb-3">Recent Posts</h2>
      {error ? (
        <p className="text-red-500">{error}</p>
      ) : posts.length > 0 ? (
        <ul className="space-y-2">
          {posts.map(post => (
            <li key={post.id} className="border-b py-2">
              <h3 className="font-medium">{post.title}</h3>
            </li>
          ))}
        </ul>
      ) : (
        <p>Loading posts...</p>
      )}
    </div>
  );
};

export default PostList;
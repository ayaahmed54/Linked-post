import React, { useEffect, useState } from 'react';
import PostCard from '../Components/PostCard';
import { getAllPostsApi } from '../services/PostServes';
import LoadingScreen from '../Components/LoadingScreen';
import CreatPost from '../Components/Card/CreatPost';

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function getAllPosts() {
    setLoading(true);
    setError(null);
    try {
      const response = await getAllPostsApi();
      console.log( response); 
      if (response?.posts) {
        setPosts(response.posts);
      } 
    } catch (err) {
      console.log( err);
    }
    setLoading(false);
  }

  useEffect(() => {
    getAllPosts();
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <CreatPost callback={getAllPosts} />
      {loading ? (
        <LoadingScreen />
      ) :  (
        posts.map((Post) => (
          <PostCard key={Post._id} Post={Post} commentLimit={1} callback={getAllPosts} />
        ))
      )}
    </div>
  );
}
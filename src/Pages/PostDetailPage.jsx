import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getSinglePostApi } from '../services/PostServes';
import PostCard from '../Components/PostCard';
import LoadingScreen from '../Components/LoadingScreen';

export default function PostDetailPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  async function getPost() {
    setError(null);
    try {
      const response = await getSinglePostApi(id);
      console.log('getSinglePostApi response:', response); // Debug
      if (response?.message && response.post) {
        setPost(response.post);
      } else {
        setError('Failed to load post.');
      }
    } catch (err) {
      setError('Error loading post. Please try again.');
      console.error('getSinglePostApi error:', err);
    }
  }

  useEffect(() => {
    getPost();
  }, [id]);

  return (
    <div className="max-w-2xl mx-auto">
      {error ? (
        <div className="text-red-500 text-center">{error}</div>
      ) : post ? (
        <PostCard Post={post} commentLimit={post.comments.length} callback={getPost} />
      ) : (
        <LoadingScreen />
      )}
    </div>
  );
}

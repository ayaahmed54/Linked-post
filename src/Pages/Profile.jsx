
import React, { useState, useEffect, useContext } from 'react';
import { Button, Avatar } from '@heroui/react';
import { getProfileApi } from '../services/ProfileServes';
import { getAllPostsApi } from '../services/PostServes';
import { AuthContext } from '../Context/AuthContext';
import { Navigate, Link } from 'react-router-dom'; 
import PostCard from '../Components/PostCard'; 
import LoadingScreen from '../Components/LoadingScreen';
export default function ProfilePage() {
  const { isLoggedIn } = useContext(AuthContext);
  const [userData, setUserData] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const profileResponse = await getProfileApi();
        console.log('Profile Response:', profileResponse);
        if (profileResponse?.user) {
          setUserData(profileResponse.user);
        } 

        const postsResponse = await getAllPostsApi();
        console.log('Posts Response:', postsResponse);
        if (postsResponse?.posts) {
          const userId = profileResponse.user?._id;
          if (userId) {
            const userPosts = postsResponse.posts.filter(post => post.user?._id === userId);
            setPosts(userPosts);
          } 
        } else {
          setPosts([]);
        }
      } catch (err) {
        console.log(err);
        setError('Error fetching data');
      }
      setLoading(false);
    }
    fetchData();
  }, []);
/*
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!userData) {
    return <h2>No user data available</h2>;
  }*/

  return <>
  {loading ? (
          <LoadingScreen />
        ) :  (
    <div className="border border-slate-500 rounded-lg bg-slate-400 p-3 w-full max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <div className="flex flex-col items-center mb-4">
        <Avatar src={userData.photo} className="w-32 h-32 rounded-full mb-2" alt="profile_img" />
        <h3 className="text-xl">Welcome, {userData.name || 'Unknown User'}</h3>
      </div>
      <div className="space-y-2 mb-4">
        <p><strong>Email:</strong> <span className="text-sm">{userData.email || 'N/A'}</span></p>
        <p><strong>Gender:</strong> <span className="text-sm">{userData.gender || 'N/A'}</span></p>
        <p><strong>Birthday:</strong> <span className="text-sm">{userData.dateOfBirth || 'N/A'}</span></p>
      </div>
      <h3 className="text-xl font-bold mb-2">Your Posts</h3>
      {posts.length > 0 ? (
        posts.map((post) => (
          <PostCard key={post._id} Post={post} commentLimit={1} callback={() => {}} />
        ))
      ) : (
        <p>No posts yet.</p>
      )}
      <div className="flex justify-between items-center my-3">
        <Link to="/change-password">
          <Button color="primary" className="p-2 text-white">Change Password</Button>
        </Link>
      </div>
    </div>)}
  </>;
}
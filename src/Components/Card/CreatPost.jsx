import { Button, Spinner } from '@heroui/react';
import React, { useEffect, useState } from 'react';
import { updatePostApi, CreatePostApi } from '../../services/PostServes';

export default function CreatPost({ callback, post, setIsUpdating }) {
  const [postBody, setPostBody] = useState(post?.body || '');
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState(post?.image || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (post?.image) {
      async function urlToFile() {
        try {
          const response = await fetch(post.image);
          const blobData = await response.blob();
          const filename = post.image.split('/').pop();
          const file = new File([blobData], filename, { type: blobData.type });
          setImage(file);
        } catch (error) {
          console.log( error);
         
        }
      }
      urlToFile();
    }
  }, [post]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const formData = new FormData();
    if (postBody) formData.append('body', postBody);
    if (image) formData.append('image', image);

    try {
      let response;
      if (setIsUpdating) {
        response = await updatePostApi(formData, post._id);
        setIsUpdating(false);
      } else {
        response = await CreatePostApi(formData); 
      }

      if (response?.message) {
        await callback();
        setPostBody('');
        setImage(null);
        setImageUrl('');
      } else {
        setError('Failed to save post.');
      }
    } catch (err) {
      console.log( err);
    }
    setLoading(false);
  }

  function handleImage(e) {
    if (e.target.files.length > 0) {
      const selectedImage = e.target.files[0];
      setImage(selectedImage);
      setImageUrl(URL.createObjectURL(selectedImage));
    }
    e.target.value = ''; 
  }

  return (
    <div className="bg-white relative rounded-md shadow-md py-3 px-3 my-5 overflow-hidden">
      {error && <div className="text-red-500 text-center mb-2">{error}</div>}
      <form onSubmit={handleSubmit}>
        <textarea
          value={postBody}
          onChange={(e) => setPostBody(e.target.value)}
          placeholder="Create post, What's on Your Mind..."
          className="border w-full p-4 rounded-md resize-none"
          rows={4}
        ></textarea>
        {imageUrl && (
          <div className="relative">
            <img src={imageUrl} className="w-full" alt="Post preview" />
            <svg
              onClick={() => {
                setImageUrl('');
                setImage(null);
              }}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6 absolute top-4 end-4 cursor-pointer"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </div>
        )}
        <div className="flex justify-between items-center">
          <label className="cursor-pointer hover:text-blue-500 flex items-center gap-1">
            <input
              onChange={handleImage}
              type="file"
              className="border hidden"
              accept="image/*"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </label>
          <Button type="submit" color="primary" isLoading={loading}>
            Post
          </Button>
        </div>
      </form>
      {loading && (
        <div className="absolute inset-0 flex justify-center items-center bg-gray-300 bg-opacity-50">
          <Spinner />
        </div>
      )}
    </div>
  );
}
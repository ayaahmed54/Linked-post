import React, { useContext, useState } from 'react';
import PostHeader from './Card/PostHeader';
import PostBody from './Card/PostBody';
import PostFooter from './Card/PostFooter';
import Commit from './Commit';
import { Button, Input } from '@heroui/react';
import { CreateCommentApi, getPostCommentsApi } from '../services/CommentServices';
import { AuthContext } from '../Context/AuthContext';
import DropdownAction from './Card/DropDowenAction';
import CreatPost from './Card/CreatPost';

export default function PostCard({ Post, commentLimit, callback }) {
  const [commentContent, setCommentContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [comments, setComments] = useState(Post.comments || []);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState(null);
  const { userData } = useContext(AuthContext);

  console.log( Post); 

  async function createComment(e) {
    e.preventDefault();
    if (commentContent.length < 2) return;
    setLoading(true);
    setError(null);
    try {
      const response = await CreateCommentApi(Post._id, commentContent);
      if (response?.message) {
        setComments(response.comments || []);
        setCommentContent('');
      } 
    } catch (err) {
      console.log( err);
    }
    setLoading(false);
  }

  async function getPostComments() {
    try {
      const response = await getPostCommentsApi(Post._id);
      if (response?.comments) {
        setComments(response.comments);
      } 
    } catch (err) {
      console.log( err);
    }
  }

  return (
    <>
      {isUpdating ? (
        <CreatPost post={Post} callback={callback} setIsUpdating={setIsUpdating} />
      ) : (
        <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5 overflow-hidden">
          <div className="w-full h-16 items-center flex justify-between">
           {Post.user && <PostHeader photo={Post.user.photo} name={Post.user.name} date={Post.createdAt} />}
            {userData?._id === Post.user._id && (
              <DropdownAction postId={Post._id} setIsUpdating={setIsUpdating} callback={callback} />
            )}
          </div>
          <PostBody body={Post.body} image={Post.image} />
          <PostFooter postId={Post._id} commentsNumber={comments.length} />
          {error && <div className="text-red-500 text-center mb-2">{error}</div>}
          <form onSubmit={createComment} className="flex gap-2 mb-2">
            <Input
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              variant="bordered"
              placeholder="Comment..."
            />
            <Button
              isLoading={loading}
              type="submit"
              disabled={commentContent.length < 2}
              color="primary"
            >
              Add Comment
            </Button>
          </form>
          {comments.length > 0 &&
            comments.slice(0, commentLimit).map((comment) => (
              <Commit
                callback={getPostComments}
                postUserId={Post.user._id}
                comment={comment}
                key={comment._id}
              />
            ))}
        </div>
      )}
    </>
  );
}

import { useContext, useState } from 'react';
import PostHeader from './Card/PostHeader';
import { AuthContext } from '../Context/AuthContext';
import DropdownAction from './Card/DropDowenAction';
import { Input, Button } from '@heroui/react';
import { UpdateCommentApi } from '../services/CommentServices';

export default function Commit({ comment, callback, postUserId }) {
  const { userData } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);

  const canDeleteComment = userData?._id === comment.commentCreator._id || userData?._id === postUserId;

  async function handleUpdateComment(e) {
    e.preventDefault();
    try {
      const response = await UpdateCommentApi(comment._id, editContent);
      if (response?.message) {
        setIsEditing(false);
        callback();
      }
    } catch (err) {
      console.log(err); 
    }
  }

  return (
    <div className="p-4 bg-gray-200 -mx-3 -mb-3">
      <div className="w-full h-16 items-center flex justify-between">
        <PostHeader
          photo={comment.commentCreator.photo}
          name={comment.commentCreator.name}
          date={comment.createdAt}
        />
        {canDeleteComment && (
          <DropdownAction
            commentId={comment._id}
            callback={callback}
            setIsEditing={setIsEditing}
          />
        )}
      </div>
      {isEditing ? (
        <form onSubmit={handleUpdateComment} className="flex gap-2 mb-2">
          <Input
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            variant="bordered"
            placeholder="Edit your comment..."
          />
          <Button
            type="submit"
            disabled={editContent.length < 2}
            color="primary"
          >
            Save
          </Button>
        </form>
      ) : (
        <p className="p-2 pb-0">{comment.content}</p>
      )}
    </div>
  );
}
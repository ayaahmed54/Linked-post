import React from 'react';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react';
import { DeletCommentApi } from '../../services/CommentServices';
import { DeletPostApi } from '../../services/PostServes';

export default function DropdownAction({ commentId, postId, setIsUpdating, setIsEditing, callback }) {
  async function deletComment() {
    try {
      const response = await DeletCommentApi(commentId);
      if (response?.message) {
        callback();
      }
    } catch (err) {
      console.error('DeletCommentApi error:', err);
    }
  }

  async function deletPost() {
    try {
      const response = await DeletPostApi(postId);
      if (response?.message) {
        callback();
      }
    } catch (err) {
      console.error('DeletPostApi error:', err);
    }
  }

  return (
    <Dropdown>
      <DropdownTrigger>
        <svg
          className="w-16 outline-0"
          xmlns="http://www.w3.org/2000/svg"
          width={27}
          height={27}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#b0b0b0"
          strokeWidth={2}
          strokeLinecap="square"
          strokeLinejoin="round"
        >
          <circle cx={12} cy={12} r={1} />
          <circle cx={19} cy={12} r={1} />
          <circle cx={5} cy={12} r={1} />
        </svg>
      </DropdownTrigger>
      <DropdownMenu aria-label="Static Actions">
        {setIsUpdating && (
          <DropdownItem onClick={() => setIsUpdating(true)} key="editPost">
            Edit Post
          </DropdownItem>
        )}
        {setIsEditing && (
          <DropdownItem onClick={() => setIsEditing(true)} key="editComment">
            Edit Comment
          </DropdownItem>
        )}
        {commentId && (
          <DropdownItem onClick={deletComment} key="deleteComment" className="text-danger" color="danger">
            Delete Comment
          </DropdownItem>
        )}
        {postId && (
          <DropdownItem onClick={deletPost} key="deletePost" className="text-danger" color="danger">
            Delete Post
          </DropdownItem>
        )}
      </DropdownMenu>
    </Dropdown>
  );
}
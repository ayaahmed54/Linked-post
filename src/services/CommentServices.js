import axios from 'axios';

export async function CreateCommentApi(postId, commentContent) {
  try {
    const { data } = await axios.post(
      `https://linked-posts.routemisr.com/comments`,
      {
        post: postId,
        content: commentContent,
      },
      {
        headers: {
          token: localStorage.getItem('token') || '',
        },
      }
    );
    console.log( data);
    return data;
  } catch (err) {
    console.log( err);
  }
}

export async function DeletCommentApi(commentId) {
  try {
    const { data } = await axios.delete(
      `https://linked-posts.routemisr.com/comments/${commentId}`,
      {
        headers: {
          token: localStorage.getItem('token') || '',
        },
      }
    );
    console.log('DeletCommentApi response:', data);
    return data;
  } catch (err) {
    console.log( err);
  }
}

export async function UpdateCommentApi(commentId, content) {
  try {
    const { data } = await axios.put(
      `https://linked-posts.routemisr.com/comments/${commentId}`,
      { content },
      {
        headers: {
          token: localStorage.getItem('token') || '',
        },
      }
    );
    console.log('UpdateCommentApi response:', data);
    return data;
  } catch (err) {
    console.log(err);
  }
}

export async function getPostCommentsApi(postId) {
  try {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/posts/${postId}/comments`,
      {
        headers: {
          token: localStorage.getItem('token') || '',
        },
      }
    );
    console.log( data);
    return data;
  } catch (err) {
    console.error( err);
  }
}
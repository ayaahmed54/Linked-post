
import axios from "axios";

export async function getProfileApi() {
  try {
    const { data } = await axios.get("https://linked-posts.routemisr.com/users/profile-data", {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    console.log(data);
    return data;
  } catch (err) {
    console.log(err);
    throw err; 
  }
}


export async function getAllPostsApi() {
  try {
    const { data } = await axios.get('https://linked-posts.routemisr.com/posts', {
      headers: {
        token: localStorage.getItem('token') || '',
      },
      params: {
        limit: 30,
        sort: '-createdAt',
      },
    });
    console.log( data); 
    return data;
  } catch (err) {
    console.log( err);
  }
}



export async function changePasswordApi({ oldPassword, newPassword }) {
  try {
    const { data } = await axios.patch('https://linked-posts.routemisr.com/users/change-password', {
      oldPassword,
      newPassword,
    }, {
      headers: {
        token: localStorage.getItem('token'),
      },
    });
    console.log(data); 
    return data;
  } catch (err) {
    console.log(err); 
    return null;
  }
}

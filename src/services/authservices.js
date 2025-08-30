import axios from 'axios';

export async function getUserDataApi() {
  try {
    const { data } = await axios.get('https://linked-posts.routemisr.com/users/profile-data', {
      headers: {
        token: localStorage.getItem('token') || '',
      },
    });
    console.log('getUserDataApi response:', data); // Debug
    return data;
  } catch (err) {
    console.error('getUserDataApi error:', err);
    return { error: err.response?.data?.err || 'An error occurred while fetching user data' };
  }
}

export async function sendRegisterData(userData) {
  try {
    const { data } = await axios.post('https://linked-posts.routemisr.com/users/signup', userData);
    console.log('sendRegisterData response:', data); // Debug
    return data;
  } catch (err) {
    console.error('sendRegisterData error:', err);
    return { error: err.response?.data?.err || 'Failed to register' };
  }
}

export async function sendLoginData(userData) {
  try {
    const { data } = await axios.post('https://linked-posts.routemisr.com/users/signin', userData);
    console.log('sendLoginData response:', data); // Debug
    return data;
  } catch (err) {
    console.error('sendLoginData error:', err);
    return { error: err.response?.data?.err || 'Failed to login' };
  }
}
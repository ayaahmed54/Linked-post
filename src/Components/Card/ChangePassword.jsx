import React, { useState } from 'react';
import { Button, Input } from '@heroui/react';
import { useNavigate } from 'react-router-dom';
import { changePasswordApi } from '../../services/ProfileServes'; 

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    try {
      const response = await changePasswordApi({ oldPassword, newPassword });
      console.log('Change Password Response:', response); 
      if (response?.message === 'success') {
        setSuccess(true);
        setError(null);
        setTimeout(() => navigate('/profile'), 2000); 
      } else {
        setError('Failed to change password');
      }
    } catch (err) {
      console.log(err); 
    }
  };

  if (success) {
    return <h2>Password changed successfully! Redirecting...</h2>;
  }

  return (
    <div className="border border-slate-500 rounded-lg bg-slate-400 p-3 w-full max-w-md mx-auto mt-5">
      <h2 className="text-2xl font-bold mb-4">Change Password</h2>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          placeholder="Current Password"
          className="w-full"
        />
        <Input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="New Password"
          className="w-full"
        />
        <Input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm New Password"
          className="w-full"
        />
        <Button color="primary" type="submit" className="w-full p-2 text-white">
          Save Changes
        </Button>
      </form>
    </div>
  );
}
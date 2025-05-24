import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const ProfileScreen = () => {
  const { userInfo } = useSelector((state) => state.userLogin);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    }
  }, [userInfo, navigate]);

  return (
    <div>
      <h2>Welcome, {userInfo?.name}</h2>
      <p>Email: {userInfo?.email}</p>
    </div>
  );
};

export default ProfileScreen;
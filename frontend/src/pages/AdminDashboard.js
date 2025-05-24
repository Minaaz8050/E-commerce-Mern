import React from 'react';
import { useSelector } from 'react-redux';

const AdminDashboard = () => {
  const { userInfo } = useSelector((state) => state.userLogin);

  if (!userInfo?.isAdmin) {
    return <p>Access denied. Admins only.</p>;
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Welcome, {userInfo.name}</p>
      <p>You have full access to manage the store.</p>
    </div>
  );
};

export default AdminDashboard;
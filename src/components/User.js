import React, { use } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { fetchUser } from './UserSlice'; // Assuming you have a UserSlice for fetching user data
import { useEffect } from 'react';
const User = ({userId}) => {

    const dispatch = useDispatch();
     useEffect(() => {
        dispatch(fetchUser(userId));
    }, [userId, dispatch]);

    const {user, loading, error} = useSelector((state) => state.user);
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
  return (
    <div>
      {user ? (
        <>
          <h3>Name: {user.name}</h3>
          <p>Email: {user.email}</p>
        </>
      ) : (
        <p>No User Data</p>
      )}
    </div>)
}

export default User;

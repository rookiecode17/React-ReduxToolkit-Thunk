import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { increment, reset } from './CounterSlice';  
import { useEffect } from 'react';
import { fetchUser } from './UserSlice'; // Assuming you have a UserSlice for fetching user data
import store from './Store';
import User from './User';
const Counter = () => {
    const count = useSelector((state) => state.counter);
    const dispatch = useDispatch();
    console.log(store.getState());

   

  return (
    <div>
      {count}
        <button onClick={() => dispatch(increment(1))}>Increment</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        <User userId={count} />
    </div>
  )
}

export default Counter

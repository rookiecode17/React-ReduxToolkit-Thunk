import {createSlice} from '@reduxjs/toolkit';
import React from 'react'


const CounterSlice = createSlice({
  name: 'counter',
  initialState: 1,
  reducers: {
    increment: (state, action) => {
      return state + action.payload;
    },
    reset: (state) => {
      return 1;
      
    }
  }
});


export const {increment, reset} = CounterSlice.actions;  
export default CounterSlice.reducer;

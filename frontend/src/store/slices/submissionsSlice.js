import { createSlice } from '@reduxjs/toolkit';

const submissionsSlice = createSlice({
  name: 'submissions',
  initialState: {
    list: [],
    loading: false,
  },
  reducers: {
    setSubmissions: (state, action) => {
      state.list = action.payload;
    },
    addSubmission: (state, action) => {
      state.list.push(action.payload);
    },
    updateSubmission: (state, action) => {
      const index = state.list.findIndex(s => s._id === action.payload._id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
  },
});

export const { setSubmissions, addSubmission, updateSubmission } = submissionsSlice.actions;
export default submissionsSlice.reducer;

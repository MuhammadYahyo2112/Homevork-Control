import { createSlice } from '@reduxjs/toolkit';

const assignmentsSlice = createSlice({
  name: 'assignments',
  initialState: {
    list: [],
    loading: false,
  },
  reducers: {
    setAssignments: (state, action) => {
      state.list = action.payload;
    },
    addAssignment: (state, action) => {
      state.list.push(action.payload);
    },
    updateAssignment: (state, action) => {
      const index = state.list.findIndex(a => a._id === action.payload._id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    deleteAssignment: (state, action) => {
      state.list = state.list.filter(a => a._id !== action.payload);
    },
  },
});

export const { setAssignments, addAssignment, updateAssignment, deleteAssignment } = assignmentsSlice.actions;
export default assignmentsSlice.reducer;

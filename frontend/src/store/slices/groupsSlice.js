import { createSlice } from '@reduxjs/toolkit';

const groupsSlice = createSlice({
  name: 'groups',
  initialState: {
    list: [],
    loading: false,
  },
  reducers: {
    setGroups: (state, action) => {
      state.list = action.payload;
    },
    addGroup: (state, action) => {
      state.list.push(action.payload);
    },
    updateGroup: (state, action) => {
      const index = state.list.findIndex(g => g._id === action.payload._id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    deleteGroup: (state, action) => {
      state.list = state.list.filter(g => g._id !== action.payload);
    },
  },
});

export const { setGroups, addGroup, updateGroup, deleteGroup } = groupsSlice.actions;
export default groupsSlice.reducer;

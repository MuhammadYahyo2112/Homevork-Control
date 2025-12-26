import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import usersReducer from './slices/usersSlice';
import groupsReducer from './slices/groupsSlice';
import assignmentsReducer from './slices/assignmentsSlice';
import submissionsReducer from './slices/submissionsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    groups: groupsReducer,
    assignments: assignmentsReducer,
    submissions: submissionsReducer,
  },
});

export default store;

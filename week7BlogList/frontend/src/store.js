import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice';
import notificationReducer from './features/notification/notificationSlice';

export default configureStore({
    reducer: {
        auth: authReducer,
        notification: notificationReducer,
    },
});
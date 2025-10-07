import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { login } from '../../services/authService';
import { setToken } from '../../services/blogService';
import { showNotification } from '../notification/notificationSlice';

const initialState = { user: null };

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(loginUser.fulfilled, (state, action) => {
            state.user = action.payload;
        });
        builder.addCase(logoutUser.fulfilled, (state) => {
            state.user = null;
        });
    },
});

export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async (credentials, { dispatch, rejectWithValue }) => {
        try {
            const user = await login(credentials);
            window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user));
            setToken(user.token);
            dispatch(showNotification({ message: `Welcome ${user.name}!`, type: 'success' }));
            return user;
        } catch (error) {
            dispatch(showNotification({ message: 'Wrong username or password', type: 'error' }));
            return rejectWithValue(error.response?.data?.error || error.message);
        }
    }
);

export const logoutUser = createAsyncThunk(
    'auth/logoutUser',
    async (_, { dispatch }) => {
        window.localStorage.removeItem('loggedBlogappUser');
        setToken(null);
        dispatch(showNotification({ message: 'Logged out successfully', type: 'success' }));
        return null; // payload for fulfilled reducer
    }
);

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
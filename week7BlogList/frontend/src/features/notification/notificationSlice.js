import { createSlice } from '@reduxjs/toolkit';

const initialState = { message: null, type: null };

const notificationSlice = createSlice({
    name: 'notification',
    initialState,
    reducers: {
        setNotification: (state, action) => {
            state.message = action.payload.message;
            state.type = action.payload.type;
        },
        clearNotification: (state) => {
            state.message = null;
            state.type = null;
        },
    },
});

export const { setNotification, clearNotification } = notificationSlice.actions;

export const showNotification = (payload) => (dispatch) => {
    dispatch(setNotification(payload));
    setTimeout(() => dispatch(clearNotification()), 4000);
};

export default notificationSlice.reducer;
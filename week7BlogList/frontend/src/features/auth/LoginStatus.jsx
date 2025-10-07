import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from './authSlice';
import LoginModal from './LoginModal';

export default function LoginStatus() {
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();

    if (!user) return <LoginModal />;

    return (
        <div className="flex items-center gap-2">
            <span className="text-sm">{user.name}</span>
            <button className="btn btn-sm btn-outline" onClick={() => dispatch(logoutUser())}>
                Logout
            </button>
        </div>
    );
}
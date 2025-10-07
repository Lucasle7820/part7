import React from 'react';
import { Link } from 'react-router-dom';
import LoginStatus from '../features/auth/LoginStatus';

export default function Nav() {
    return (
        <nav className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <Link to="/" className="btn btn-ghost text-xl">
                    Home
                </Link>
            </div>

            {/* For small screens: dropdown menu */}
            <div className="navbar-end md:hidden">
                <div className="dropdown">
                    <label tabIndex={0} className="btn btn-ghost">
                        ☰
                    </label>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-40"
                    >
                        <li>
                            <Link to="/blogs">Blogs</Link>
                        </li>
                        <li>
                            <Link to="/users">Users</Link>
                        </li>
                    </ul>
                </div>
            </div>

            {/* For larger screens */}
            <div className="navbar-end gap-4">
                <ul className="hidden md:flex menu menu-horizontal px-1">
                    <li>
                        <Link to="/blogs">Blogs</Link>
                    </li>
                    <li>
                        <Link to="/users">Users</Link>
                    </li>
                </ul>

                <LoginStatus />
            </div>
        </nav>
    );
}
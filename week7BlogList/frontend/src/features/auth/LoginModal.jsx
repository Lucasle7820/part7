import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "./authSlice";

export default function LoginModal({ onLogin }) {
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.auth);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(loginUser({ username, password }));

        const user = JSON.parse(window.localStorage.getItem("loggedBlogappUser"));
        if (user) {
            document.getElementById("login_modal").checked = false; // close modal
            setUsername("");
            setPassword("");
        }
    };

    return (
        <>
            {/* Button to open modal */}
            <label htmlFor="login_modal" className="btn btn-primary">
                Login
            </label>

            {/* Modal */}
            <input type="checkbox" id="login_modal" className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box w-full max-w-md p-6 rounded-2xl">
                    <h3 className="font-bold text-lg mb-4 text-center">Login</h3>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="label">
                                <span className="label-text">Username</span>
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                className="input input-bordered w-full"
                                required
                            />
                        </div>

                        <div>
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="input input-bordered w-full"
                                required
                            />
                        </div>

                        {error && <p className="text-error text-sm">{error}</p>}

                        <button
                            type="submit"
                            className={`btn btn-primary w-full mt-2 ${loading ? "loading" : ""}`}
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <div className="modal-action justify-center">
                        <label htmlFor="login_modal" className="btn btn-outline mt-4">
                            Close
                        </label>
                    </div>
                </div>
            </div>
        </>
    );
}

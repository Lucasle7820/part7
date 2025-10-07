import { Link } from 'react-router-dom';
import { getAll } from '../services/userService';
import { useQuery } from '@tanstack/react-query';

export default function UserList() {

    const { data: users = [], isLoading, isError, error } = useQuery({
        queryKey: ['users'],
        queryFn: getAll,
    });

    if (isLoading) return <p>Loading users...</p>;
    if (isError) return <p>Error loading users: {error?.message}</p>;
    return (
        <div className="max-w-4xl mx-auto mt-8 px-4">
            <div className="card bg-base-100 shadow-md border border-base-300">
                <div className="card-body">
                    <h2 className="card-title text-2xl font-semibold mb-4">Users</h2>

                    <div className="overflow-x-auto">
                        <table className="table table-zebra w-full">
                            <thead>
                                <tr>
                                    <th className="text-left">Username</th>
                                    <th className="text-left">Number of Posts</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.length === 0 ? (
                                    <tr>
                                        <td colSpan="2" className="text-center text-gray-500 py-4">
                                            No users found.
                                        </td>
                                    </tr>
                                ) : (
                                    users.map((user) => (
                                        <tr key={user.id} className="hover">
                                            <td>
                                                <Link
                                                    to={`/users/${user.id}`}
                                                    className="text-primary hover:underline font-medium"
                                                >
                                                    {user.username}
                                                </Link>
                                            </td>
                                            <td>{user.blogCount}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
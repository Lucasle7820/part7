import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useAllBlogs } from '../features/blog/blogHooks';

export default function Home() {
    const user = useSelector((state) => state.auth.user)
    const { blogs, isLoading, isError, error } = useAllBlogs()

    if (isLoading)
        return (
            <div className="flex justify-center items-center h-64">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        )

    if (isError)
        return (
            <div className="alert alert-error max-w-md mx-auto mt-10">
                <span>Error loading blogs: {error?.message || "Unknown error"}</span>
            </div>
        )

    if (blogs.length === 0)
        return (
            <div className="alert alert-warning max-w-md mx-auto mt-10">
                <span>No blogs available.</span>
            </div>
        )

    return (
        <div className="container mx-auto max-w-3xl p-6 space-y-6">
            {/* Header */}
            <h1 className="text-3xl font-bold text-center bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
                Blog App
            </h1>

            {/* User status */}
            {user ? (
                <div className="alert alert-success shadow-sm">
                    <span>Welcome, {user.name}!</span>
                </div>
            ) : (
                <div className="alert alert-info shadow-sm">
                    <span>Log in to create or edit blogs</span>
                </div>
            )}

            {/* Blog list */}
            <h2 className="text-xl font-semibold mt-6">Blogs</h2>
            <div className="grid gap-4 justify-center">
                {blogs.map((blog) => (
                    <Link
                        key={blog.id}
                        to={`/blogs/${blog.id}`}
                        className="card bg-base-100 shadow-sm hover:shadow-md transition w-full sm:w-80 md:w-[36rem]"
                    >
                        <div className="card-body p-3 space-y-1">
                            <h2 className="card-title text-base">{blog.title}</h2>
                            <p className="text-sm opacity-70">by {blog.author}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}
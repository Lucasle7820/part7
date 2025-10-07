
import { useParams, useNavigate } from 'react-router-dom';
import { useBlogMutations } from '../features/blog/blogHooks';
import { useUserBlogs } from '../features/blog/blogHooks';
import BlogList from '../features/blog/BlogList';

export default function UserView() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { blogs, isLoading, isError, error, queryKey } = useUserBlogs(id);
    const { handleLike, handleDelete } = useBlogMutations(queryKey);

    if (isLoading) return <p>Loading user's blogs...</p>;
    if (isError) return <p>Error loading blogs: {error?.message || 'Unknown error'}</p>;
    if (blogs.length === 0) return <p>No blogs found for this user.</p>;


    return (
        <div className="max-w-5xl mx-auto mt-8 px-4">
            {/* Back Button */}
            <button
                onClick={() => navigate('/users')}
                className="btn btn-outline btn-sm mb-4"
            >
                ← Back to Users
            </button>

            <div className='container mx-auto max-w-max'>
                <div className='flex flex-col justify-center mt-6 gap-6'>
                    {/* Header */}
                    <h2 className="text-2xl font-semibold">
                        User’s Blogs
                        <span className="ml-2 text-sm text-gray-500">
                            ({blogs.length})
                        </span>
                    </h2>

                    {/* Blog List */}
                    {blogs.length === 0 ? (
                        <div className="alert alert-info shadow-sm">
                            <span>This user hasn’t written any blogs yet.</span>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <BlogList
                                blogs={blogs}
                                handleLike={handleLike}
                                handleDelete={handleDelete}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
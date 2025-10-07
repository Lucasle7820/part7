import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useSingleBlog, useBlogMutations } from '../features/blog/blogHooks';
import Blog from '../features/blog/Blog';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addComment } from '../services/blogService';

export default function BlogView() {
    const { id } = useParams();
    const { blog, isLoading, isError, error, queryKey } = useSingleBlog(id);
    const { handleLike, handleDelete } = useBlogMutations(queryKey);

    const user = useSelector(state => state.auth.user);
    console.log('Current user:', user);

    const queryClient = useQueryClient();
    const [newComment, setNewComment] = useState('');


    const commentMutation = useMutation({
        mutationFn: (comment) => addComment(id, comment),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey });
            setNewComment('');
        },
    });

    const handleAddComment = (e) => {
        e.preventDefault();
        if (newComment.trim()) {
            commentMutation.mutate(newComment);
        }
    };


    if (isLoading) return <p>Loading blog...</p>;
    if (isError) return <p>Error loading blog: {error?.message || 'Unknown error'}</p>;
    if (!blog) return <p>Blog not found.</p>;

    return (
        <div className="max-w-3xl mx-auto p-4 space-y-6">
            {/* Blog Content */}
            <div className="card bg-base-100 shadow-md">
                <div className="card-body space-y-2">
                    <h2 className="card-title text-xl font-semibold">{blog.title}</h2>
                    <Blog blog={blog} handleLike={handleLike} handleDelete={handleDelete} />
                </div>
            </div>

            {/* Comments */}
            <div className="space-y-3">
                <h3 className="text-lg font-medium">Comments</h3>
                {blog.comments && blog.comments.length > 0 ? (
                    <ul className="space-y-2">
                        {blog.comments.map((comment, index) => (
                            <li key={index} className="p-3 rounded-lg bg-base-200">
                                <p>{comment.text}</p>
                                <small className="text-xs text-gray-500">
                                    {new Date(comment.createdAt).toLocaleString()}
                                </small>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="alert alert-info shadow-sm">
                        <span>No comments yet.</span>
                    </div>
                )}

                {/* Add Comment Form */}
                {user && (
                    <form onSubmit={handleAddComment} className="mt-4 space-y-3">
                        <input
                            type="text"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Add a comment..."
                            className="input input-bordered w-full"
                            required
                        />
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={commentMutation.isLoading}
                        >
                            {commentMutation.isLoading ? 'Adding...' : 'Add Comment'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
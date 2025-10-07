import React, { useRef } from 'react';
import BlogList from '../features/blog/BlogList';
import NewBlogForm from '../features/blog/NewBlogForm';
import Togglable from '../components/Togglable';
import { useAllBlogs, useBlogMutations } from '../features/blog/blogHooks';

export default function Blogs() {

    const { blogs, isLoading, isError, error, queryKey } = useAllBlogs();
    const { handleLike, handleDelete } = useBlogMutations(queryKey);

    if (isLoading) return <p>Loading blogs...</p>;
    if (isError) return <p>Error loading blogs: {error?.message || 'Unknown error'}</p>;
    if (blogs.length === 0) return <p>No blogs available.</p>;


    return (
        <div className="max-w-3xl mx-auto mt-8 px-6">
            <div className="flex flex-col items-center gap-4">
                <h2 className="text-3xl font-semibold mt-6 bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
                    Blogs
                </h2>
                <Togglable buttonLabel="create new blog" >
                    <NewBlogForm />
                </Togglable>
                <BlogList blogs={blogs} handleLike={handleLike} handleDelete={handleDelete} />
            </div>
        </div>
    );
}
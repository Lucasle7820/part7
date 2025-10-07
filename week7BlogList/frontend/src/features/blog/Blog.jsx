import React from 'react';
import { useSelector } from 'react-redux';
import { Trash2, ThumbsUp } from "lucide-react";

export default function Blog({ blog, handleLike, handleDelete }) {

  const currentUser = useSelector((state) => state.auth.user);

  const blogUserId = typeof blog.user === 'string'
    ? blog.user
    : (blog.user?.id ?? blog.user?._id);

  const currentUserId = currentUser?.id ?? currentUser?._id;

  const canDelete = Boolean(
    currentUserId &&
    blogUserId &&
    currentUserId.toString() === blogUserId.toString()
  );

  const confirmDelete = () => {
    if (window.confirm(`Delete blog "${blog.title}" by ${blog.author}?`)) {
      handleDelete(blog);
    }
  };

  return (
    <div className="p-3 border rounded-md shadow-sm space-y-2 w-full">
      <h3 className="font-semibold text-lg">
        {blog.title}{" "}
        <span className="text-gray-600">by {blog.author}</span>
      </h3>

      <p>Likes: {blog.likes}</p>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => handleLike(blog)}
          className="btn btn-sm btn-primary flex items-center gap-1"
        >
          <ThumbsUp size={16} /> Like
        </button>

        {canDelete && (
          <button
            type="button"
            onClick={confirmDelete}
            className="btn btn-sm btn-error flex items-center gap-1"
          >
            <Trash2 size={16} /> Delete
          </button>
        )}
      </div>
    </div>
  );
}
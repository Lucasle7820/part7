import React, { useState } from 'react';
import { useCreateBlog } from './blogHooks';


export default function NewBlogForm() {
  const [form, setForm] = useState({ title: "", author: "", url: "" });
  const { createBlog, loading } = useCreateBlog();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createBlog(form);
    setForm({ title: "", author: "", url: "" }); // reset after submission
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-base-100 p-6 rounded-xl shadow-md space-y-4"
    >
      <h2 className="text-xl font-semibold text-center">Create a New Blog</h2>

      {/* Title */}
      <div className="form-control">
        <label className="label">
          <span className="label-text">Title</span>
        </label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter blog title"
          className="input input-bordered w-full"
          required
        />
      </div>

      {/* Author */}
      <div className="form-control">
        <label className="label">
          <span className="label-text">Author</span>
        </label>
        <input
          type="text"
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Enter author name"
          className="input input-bordered w-full"
          required
        />
      </div>

      {/* URL */}
      <div className="form-control">
        <label className="label">
          <span className="label-text">URL</span>
        </label>
        <input
          type="url"
          name="url"
          value={form.url}
          onChange={handleChange}
          placeholder="Enter blog URL"
          className="input input-bordered w-full"
          required
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className={`btn btn-primary w-full ${loading ? "loading" : ""}`}
        disabled={loading}
      >
        {loading ? "Creating..." : "Create Blog"}
      </button>
    </form>
  );
}
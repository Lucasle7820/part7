const express = require('express');
const Blog = require('../models/blog');
const User = require('../models/user');
const jwt = require('jsonwebtoken');
const { userExtractor } = require('../utils/middleware');

const blogsRouter = express.Router();

blogsRouter.get('/', async (req, res) => {
  const blogs = await Blog.find({}).populate('user', {
    username: 1,
    name: 1,
    id: 1,
  });
  res.json(blogs);
});

blogsRouter.get('/:id', async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate('user', {
    username: 1,
    name: 1,
    id: 1,
  });
  if (!blog) {
    return res.status(404).end();
  }
  res.json(blog);
});

blogsRouter.post('/', userExtractor, async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'user not authenticated' });
    }

    const blog = new Blog({ ...req.body, user: req.user._id });
    const savedBlog = await blog.save();

    req.user.blogs = (req.user.blogs || []).concat(savedBlog._id);
    await req.user.save();

    const populatedBlog = await Blog.findById(savedBlog._id).populate('user', {
      username: 1,
      name: 1,
      id: 1,
    });

    res.status(201).json(populatedBlog);
  } catch (err) {
    next(err);
  }
});


blogsRouter.post('/:id/comments', userExtractor, async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'user not authenticated' });
    }

    try {
      const blogId = req.params.id;
      const { comment } = req.body; // comment text

      if (!comment || typeof comment !== 'string' || comment.trim() === '') {
        return res.status(400).json({ error: 'Comment must be a non-empty string' });
      }

      // sanitize/escape content here or on render side
      const newComment = { text: comment.trim(), createdAt: new Date() };

      // atomic push; return new comments or the whole blog
      const updated = await Blog.findByIdAndUpdate(
        blogId,
        { $push: { comments: newComment } },
        { new: true } // return updated doc
      );

      if (!updated) return res.status(404).end();

      // return either updated.comments or full blog
      res.status(201).json({ comments: updated.comments });
    } catch (err) {
      next(err);
    }
  } catch (outerErr) {
    next(outerErr);
  }
});



blogsRouter.put('/:id', async (req, res) => {
  const body = req.body;

  const updatedBlog = await Blog.findByIdAndUpdate(
    req.params.id,
    { likes: body.likes },
    { new: true, runValidators: true, context: 'query' }
  ).populate('user', {
    username: 1,
    name: 1,
    id: 1,
  });

  if (updatedBlog) {
    res.json(updatedBlog);
  } else {
    res.status(404).end();
  }
});

blogsRouter.delete('/:id', userExtractor, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    return res.status(404).json({ error: 'blog not found' });
  }

  if (blog.user.toString() !== req.user.id.toString()) {
    return res.status(401).json({ error: 'unauthorized' });
  }

  await Blog.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

module.exports = blogsRouter;

const bcrypt = require('bcrypt');
const usersRouter = require('express').Router();
const User = require('../models/user');
const Blog = require('../models/blog');

usersRouter.post('/', async (request, response) => {
  const { username, name, password } = request.body;

  if (!username || !password) {
    return response
      .status(400)
      .json({ error: 'username and password are required' });
  }

  if (username.length < 3 || password.length < 3) {
    return response.status(400).json({
      error: 'username and password must be at least 3 characters long',
    });
  }

  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return response.status(400).json({ error: 'username must be unique' });
  }

  const saltRounds = 10;
  const passwordHash = await bcrypt.hash(password, saltRounds);

  const user = new User({
    username,
    name,
    passwordHash,
  });

  const savedUser = await user.save();

  response.status(201).json(savedUser);
});

usersRouter.get('/', async (req, res) => {
  try {
    const users = await User.find({})
      .populate('blogs', { title: 1 }); // Or just count
    const userList = users.map((user) => ({
      id: user._id.toString(),
      username: user.username,
      blogCount: user.blogs.length,
    }));

    res.json(userList);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});


usersRouter.get('/:id/blogs', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('blogs'); // Uses blogs array refs
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.blogs.length === 0) return res.status(404).json({ error: 'No blogs found' });
    res.json(user.blogs.map(blog => blog.toJSON())); // toJSON for id transform
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});


module.exports = usersRouter;

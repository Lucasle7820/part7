import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';

import Nav from './components/Nav';
import Notification from './components/Notification';
import Footer from './components/Footer';

import Home from './pages/Home';
import Blogs from './pages/Blogs';
import Users from './pages/Users';
import UserView from './pages/UserView';
import BlogView from './pages/BlogView';

import { setToken } from './services/blogService'; // Ensure this is correctly imported
import { setUser } from './features/auth/authSlice';


function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser');
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      dispatch(setUser(user));
      setToken(user.token);  // If setToken is global, move it here or to a util
    }
  }, [dispatch]);  // Runs once on mount


  return (
    <div className="App">
      <Nav />
      <Notification />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<UserView />} />
          <Route path="/blogs/:id" element={<BlogView />} />
        </Routes>
      </main>
      <Footer className="flex justify-center items-center" />
    </div>
  );
}

export default App;
import axios from 'axios';
const baseUrl = `${import.meta.env.VITE_BACKEND_URL}/api/login`;

export const login = async (credentials) => {
  try {
    const response = await axios.post(baseUrl, credentials);
    return response.data; // Ensure this returns the *full* object—no destructuring like { token, ... } that omits id
  } catch (error) {
    throw error; // Re-throw for the thunk to handle
  }
};
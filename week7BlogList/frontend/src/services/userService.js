import axios from 'axios';
const baseUrl = import.meta.env.VITE_BACKEND_URL + '/api/users';

let token = null;

export const setToken = newToken => {
    token = `Bearer ${newToken}`;
};

export const getConfig = () => ({
    headers: { Authorization: token },
});

export const getAll = async () => {
    const res = await axios.get(baseUrl);
    return res.data;
};

export const getUserBlogs = async (userId) => {
    const res = await axios.get(`${baseUrl}/${userId}/blogs`, getConfig());
    return res.data;
}
import axios from 'axios';
const baseUrl = import.meta.env.VITE_BACKEND_URL + '/api/blogs';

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

export const getBlogById = async (id) => {
  const res = await axios.get(`${baseUrl}/${id}`, getConfig());
  return res.data;
}

export const create = async newObject => {
  const res = await axios.post(baseUrl, newObject, getConfig());
  return res.data;
};

export const update = async (id, newObject) => {
  const res = await axios.put(`${baseUrl}/${id}`, newObject, getConfig());
  return res.data;
};

export const remove = async id => {
  const res = await axios.delete(`${baseUrl}/${id}`, getConfig());
  return res.data;
};

export const addComment = async (id, comment) => {
  const response = await axios.post(`${baseUrl}/${id}/comments`, { comment }, getConfig());
  return response.data.comments;
};
import axios from './axiosConfig';

export async function register({ name, email, password }) {
  const response = await axios.post('/auth/register', {
    name,
    email,
    password,
  });
  return response.data;
}

export async function login({ email, password }) {
  const response = await axios.post('/auth/login', {
    email,
    password,
  });
  return response.data;
}


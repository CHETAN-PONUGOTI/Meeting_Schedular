import axios from 'axios';

const api = axios.create({
  baseURL: 'https://meeting-schedular-y5xt.onrender.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
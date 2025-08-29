import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://api.hadith.com/v1',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'API-Key': process.env.REACT_APP_API_KEY
  }
});

export default api; 
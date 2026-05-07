import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://api.aoneall.city',
  timeout: 10000,
});

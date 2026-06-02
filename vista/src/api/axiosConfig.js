import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5135/api', // El puerto de tu backend en C#
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;

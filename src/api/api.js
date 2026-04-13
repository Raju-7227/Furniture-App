import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://www.io.pixelsoftwares.com/',
    timeout: 10000,
    headers: {
        apikey: 'pixel',
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use(request => {
    console.log("Starting Request:", request);
    return request;
});

export default apiClient;
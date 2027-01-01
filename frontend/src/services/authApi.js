import axios from "axios";

const authApi = axios.create({

  baseURL:
    import.meta.env.VITE_AUTH_API_URL ||
    "http://localhost:3001/api",

  timeout: 10000

});


// JWT Authentication

authApi.interceptors.request.use((config) => {

  const token =
    localStorage.getItem("token");

  if (token) {

    config.headers.Authorization =
      `Bearer ${token}`;

  }

  return config;

});


export default authApi;
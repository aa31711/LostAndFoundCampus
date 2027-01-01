import axios from "axios";

const API = axios.create({

  baseURL:
    import.meta.env.VITE_ITEM_API_URL ||
    "http://localhost:3002/api",

  timeout: 10000

});

export default API;
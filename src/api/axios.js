import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000",   // FastAPI default URL
    timeout: 10000,                     // optional but good
});

// optional: you can add interceptors here later
// api.interceptors.request.use(config => {
//   console.log("Request:", config);
//   return config;
// });

export default api;

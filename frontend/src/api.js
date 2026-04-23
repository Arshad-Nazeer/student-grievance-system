import axios from "axios";

const API = axios.create({
  baseURL: "https://grievance-backend-f52p.onrender.com/api"
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = token;
  }
  return req;
});

export default API;
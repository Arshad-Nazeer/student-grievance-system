// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:6200/api"
// });

// // Attach token automatically
// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     req.headers.Authorization = token;
//   }
//   return req;
// });

// export default API;
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:6200/api"
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = token;
  }
  return req;
});

export default API;
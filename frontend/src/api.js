import axios from "axios";

const API = axios.create({
  baseURL: "https://lost-found-item-management-system-2gh6.onrender.com/api"
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = token;
  return req;
});

export default API;
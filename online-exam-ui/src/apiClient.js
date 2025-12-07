import axios from "axios";

const api = axios.create({
  baseURL: "http://YOUR_EC2_PUBLIC_DNS:8000/api", // Django backend
});

export default api;

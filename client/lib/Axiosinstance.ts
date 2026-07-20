import axios from "axios";

const axiosInstance = axios.create({
  // Expose to client-side using NEXT_PUBLIC_
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
import axios from "axios";
const axiosInstance = axios.create({
  baseURL: "http://localhost:60326",
  withCredentials: true,
});

export default axiosInstance;

import axios from "axios";

export const BaseURL = "http://localhost:3005";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3005",
  withCredentials: true,
});
const Connection = async () => {
  try {
    const response = await axiosInstance.get("/api/connection");
  } catch (error) {}
};

Connection();

export default axiosInstance;

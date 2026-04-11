// import axios from "axios";

// const BASE_URL="/api/v1/"
// const axiosInstance=axios.create()

// axiosInstance.defaults.baseURL=BASE_URL;

// export default axiosInstance;


import axios from "axios";

// Backend URL
const BASE_URL = "http://localhost:5000/api/v1/";

// Create axios instance
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
import axios from "axios";

// Create an Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // Replace with your API base URL
  timeout: 10000, // Set a timeout limit for requests
});

// Request interceptor
api.interceptors.request.use((config) => {
  // Check if the config object has an `auth` property
  if (config.includeToken) {
    // Get the token from local storage
    const token = localStorage.getItem("token");

    // Append the Authorization header if the token exists
    if (token) {
      config.headers.Authorization = `${token}`;
    }
  }

  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // You can modify the response before it's returned to the calling function
    return response;
  },
  (error) => {
    if (!error.response) {
      // Network error
      // alert("Network error: Please check your internet connection.");
      console.log("something went wrong")
    } else {
      // You can handle specific status codes here if needed
      if (error.response.status === 401) {
        // Handle unauthorized errors
        console.log("Unauthorized, redirecting to login...");
      }
    }
    return Promise.reject(error);
  }
);

export default api;

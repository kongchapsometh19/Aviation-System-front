import axios from "axios";

const api = axios.create({
  // ◄── កែសម្រួលត្រង់នេះ៖ ប្រើ 127.0.0.1 ជំនួសឱ្យ localhost ដើម្បីជៀសវាងបញ្ហា IPv6 នៅលើ Windows
  // និងធានាថាមានសញ្ញា / នៅចុងបញ្ចប់នៃ api
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("caams_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("caams_token");
      localStorage.removeItem("caams_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default api;

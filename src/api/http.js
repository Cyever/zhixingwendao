import axios from "axios";

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api', // 开发用 /api 就行
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})


// 请求拦截器（后续有 token 再加）
http.interceptors.request.use((config) => {
  // const token = yourStore.token
  // if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 响应拦截器：统一错误信息
http.interceptors.response.use(
  (res) => res,
  (err) => {
    const data = err.response?.data;
    const message = data?.detail || data?.message || err.message || "网络错误";
    return Promise.reject(new Error(message));
  }
);

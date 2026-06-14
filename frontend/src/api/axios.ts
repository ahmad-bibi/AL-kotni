import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://store.local/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// إضافة التوكن تلقائياً قبل كل طلب
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// // معالجة الخطأ 401 (انتهاء الصلاحية)
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       console.log(
//         "401 Source:",
//         error.config?.url
//       );
//     }

//     return Promise.reject(error);
//   }
// );


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.log(
        "401 from:",
        error.config?.url
      );
    }
    return Promise.reject(error);
  }
);



export default api;
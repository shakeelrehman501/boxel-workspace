import api from "@/utils/api";

const authService = {
  register: (data) => api.post("/auth/register", data).then((r) => r.data),
  login: (data) => api.post("/auth/login", data).then((r) => r.data),
};
export default authService;


// const register = async (payload) => {
//   const response = await axiosInstance.post("/auth/register", payload);
//   return response.data;
// };

// const register = async (payload) => {
//   const { data } = await axiosInstance.post("/auth/register", payload);
//   return data;
// };

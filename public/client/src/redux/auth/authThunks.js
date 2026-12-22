import { createAsyncThunk } from "@reduxjs/toolkit";
import authService from "./authService";

const normalizeError = (error) => ({
  message:
    error.response?.data?.message || error.message || "Something went wrong",
  status: error.response?.status ?? null,
  fieldErrors: error.response?.data?.errors ?? null, // validation errors
});

const createAuthThunk = (name, serviceFn) =>
  createAsyncThunk(`auth/${name}`, async (payload, { rejectWithValue }) => {
    
    try {
      return await serviceFn(payload);
    } catch (err) {
      return rejectWithValue(normalizeError(err));
    }
  });

const registerUser = createAuthThunk("register", authService.register);
const loginUser = createAuthThunk("login", authService.login);

export { registerUser, loginUser };

// const rejectApiError = (error, rejectWithValue) => {
//   return rejectWithValue(
//     error.response?.data?.message ||
//     error.message ||
//     "Something went wrong"
//   );
// };

// // Register
// const registerUserThunk = createAsyncThunk('/register',
//   async (payload, {rejectWithValue})=>{
//     try {
//       return await authService.register(payload);
//     } catch (error) {
//       return rejectApiError(error, rejectWithValue);
//     }
//   }
// )

// const loginUserThunk = createAsyncThunk(
//   "auth/login",
//   async (payload, { rejectWithValue }) => {
//     try {
//       return await authService.login(payload);
//     } catch (error) {
//       return rejectApiError(error, rejectWithValue);
//     }
//   }
// );



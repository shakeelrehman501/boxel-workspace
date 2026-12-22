

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice"

const store = configureStore({
  reducer: {
    auth:authReducer, 
  },
  devtools:import.meta.env.MODE !== "production"
})

export default store;
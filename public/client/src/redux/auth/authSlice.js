import { createSlice } from "@reduxjs/toolkit";
import { registerUser, loginUser } from "./authThunks";
import { initialState, idle } from "./authConstants";

// har thunk ke pending/fulfilled/rejected ko generic handle karne ka helper
const thunkMap = {
  register: registerUser,
  login: loginUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError: (state, { payload }) => {
      state.requests[payload] = { ...idle }; // e.g. dispatch(clearAuthError("login"))
    },
    sessionExpired: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    // ---- 1) data-specific handling (addCase pehle) ----
    builder
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.user = payload.data;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        // backend register par auto-login karta hai
        state.user = payload.data;
        state.isAuthenticated = true;
      });

    // ---- 2) generic status handling (addMatcher baad mein) ----
    Object.entries(thunkMap).forEach(([key, thunk]) => {
      builder
        .addMatcher(thunk.pending.match, (state) => {
          state.requests[key] = { status: "loading", error: null };
        })
        .addMatcher(thunk.fulfilled.match, (state) => {
          state.requests[key] = { status: "succeeded", error: null };
        })
        .addMatcher(thunk.rejected.match, (state, action) => {
          state.requests[key] = {
            status: "failed",
            error: action.payload ?? { message: action.error.message },
          };
        });
    });
  }
});

export const { clearAuthError, sessionExpired } = authSlice.actions;

export default authSlice.reducer;

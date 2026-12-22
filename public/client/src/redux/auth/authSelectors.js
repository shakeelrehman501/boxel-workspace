// Operation selectors

// export const selectUser = (state) => state.auth.user;
export const selectUser = (s) => s.auth.user;
export const selectIsAuthenticated = (s) => s.auth.isAuthenticated;
export const selectIsInitialized = (s) => s.auth.isInitialized;
export const selectUserRole = (s) => s.auth.user?.role; // admin | teacher | student
export const selectIsVerified = (s) => s.auth.user?.isVerified;

// factory selectors: ek hi jagah se request state
export const selectRequest = (name) => (s) => s.auth.requests[name];
export const selectIsLoading = (name) => (s) => s.auth.requests[name].status === "loading";

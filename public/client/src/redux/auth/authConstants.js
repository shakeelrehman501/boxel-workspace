

export const idle = {
  status: "idle",
  error: null,
  // message: null,
};

export const initialState = () => ({
  user: null,
  isAuthenticated: false,
  // requests
  requests: {
    register: { ...idle },
  },
});

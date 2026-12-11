import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import employerReducer from "./slices/employerSlice";
import employeeReducer from "./slices/employeeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    employer: employerReducer,
    employee: employeeReducer,
  },
});

export default store;
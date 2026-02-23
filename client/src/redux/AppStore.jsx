import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./AuthSlice";

export const AppStore = configureStore({
  reducer: {
    authKey: authReducer,
  },
});

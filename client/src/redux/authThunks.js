import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../api/axiosInstance";

export const loginThunk = createAsyncThunk(
  "/api/auth/login",
  async (loginData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/api/auth/login", loginData);
      const data = await response.data;
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const signupThunk = createAsyncThunk(
  "/api/auth/signup",
  async (signupData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/api/auth/signup", signupData);
      const data = await response.data;
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const logoutThunk = createAsyncThunk(
  "/api/auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/api/auth/logout");
      const data = await response.data;
      return data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const verifyThunk = createAsyncThunk(
  "/api/auth/verify",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/api/auth/verify");
      const data = await response.data;
      console.log("data");
      console.log(data.response);
      return data;
    } catch (err) {
      console.log("err");
      console.log(err.response.data.msg);
      return rejectWithValue(err.response.data);
    }
  }
);

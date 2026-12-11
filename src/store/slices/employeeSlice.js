import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";
import { setAuthUser } from "./authSlice";

// PATCH /api/employee/profile (Step 2 Registration & Profile Update)
export const updateEmployeeProfile = createAsyncThunk(
  "employee/updateProfile",
  async (profileData, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        "/employee/profile",
        profileData
      );
      if (response.data.user) {
        dispatch(setAuthUser(response.data.user));
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update employee profile"
      );
    }
  }
);

// GET /api/employee/authorizations
export const fetchAuthorizations = createAsyncThunk(
  "employee/fetchAuthorizations",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/employee/authorizations");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch authorizations"
      );
    }
  }
);

// POST /api/employee/schedule-assessment
export const scheduleAssessment = createAsyncThunk(
  "employee/scheduleAssessment",
  async (bookingData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/employee/schedule-assessment",
        bookingData
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to schedule assessment"
      );
    }
  }
);

// GET /api/employee/bookings
export const fetchBookings = createAsyncThunk(
  "employee/fetchBookings",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get("/employee/bookings");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch bookings"
      );
    }
  }
);

const employeeSlice = createSlice({
  name: "employee",
  initialState: {
    authorizations: [],
    bookings: [],
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearEmployeeMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Update Employee Profile
      .addCase(updateEmployeeProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEmployeeProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
      })
      .addCase(updateEmployeeProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Authorizations
      .addCase(fetchAuthorizations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAuthorizations.fulfilled, (state, action) => {
        state.loading = false;
        state.authorizations = action.payload.authorizations;
      })
      .addCase(fetchAuthorizations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Schedule Assessment
      .addCase(scheduleAssessment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(scheduleAssessment.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings.unshift(action.payload.booking);
        state.successMessage = action.payload.message;
      })
      .addCase(scheduleAssessment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Bookings
      .addCase(fetchBookings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload.bookings;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearEmployeeMessages } = employeeSlice.actions;
export default employeeSlice.reducer;
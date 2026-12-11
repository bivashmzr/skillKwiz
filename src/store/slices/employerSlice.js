import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";
import { setAuthUser } from "./authSlice";

// PATCH /api/employer/profile (Step 2 Registration & Profile Edit)
export const updateEmployerProfile = createAsyncThunk(
  "employer/updateProfile",
  async (profileData, { dispatch, rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        "/employer/profile",
        profileData
      );
      if (response.data.user) {
        dispatch(setAuthUser(response.data.user));
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update employer profile"
      );
    }
  }
);

// POST /api/employer/assessment-request
export const createAssessmentRequest = createAsyncThunk(
  "employer/createAssessmentRequest",
  async (requestData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        "/employer/assessment-request",
        requestData
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create assessment request"
      );
    }
  }
);

// GET /api/employer/candidates
export const fetchCandidates = createAsyncThunk(
  "employer/fetchCandidates",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append("search", filters.search);
      if (filters.location) params.append("location", filters.location);
      if (filters.jobFamily) params.append("jobFamily", filters.jobFamily);
      if (filters.gender?.length)
        params.append("gender", filters.gender.join(","));
      if (filters.skills?.length)
        params.append("skills", filters.skills.join(","));

      const queryString = params.toString();
      const response = await axiosInstance.get(
        `/employer/candidates${queryString ? `?${queryString}` : ""}`
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to load candidates"
      );
    }
  }
);

// GET /api/employer/candidates/:candidateId/report
export const fetchCandidateReport = createAsyncThunk(
  "employer/fetchCandidateReport",
  async (candidateId, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `/employer/candidates/${candidateId}/report`
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to load candidate report"
      );
    }
  }
);

const employerSlice = createSlice({
  name: "employer",
  initialState: {
    candidates: [],
    candidateCount: 0,
    selectedReport: null,
    lastAssessmentRequest: null,
    loading: false,
    reportLoading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearEmployerMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
    clearSelectedReport: (state) => {
      state.selectedReport = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Update Employer Profile
      .addCase(updateEmployerProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEmployerProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
      })
      .addCase(updateEmployerProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create Assessment Request
      .addCase(createAssessmentRequest.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createAssessmentRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.lastAssessmentRequest = action.payload.request;
        state.successMessage = action.payload.message;
      })
      .addCase(createAssessmentRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Candidates
      .addCase(fetchCandidates.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCandidates.fulfilled, (state, action) => {
        state.loading = false;
        state.candidates = action.payload.candidates;
        state.candidateCount = action.payload.count;
      })
      .addCase(fetchCandidates.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch Candidate Report
      .addCase(fetchCandidateReport.pending, (state) => {
        state.reportLoading = true;
        state.error = null;
      })
      .addCase(fetchCandidateReport.fulfilled, (state, action) => {
        state.reportLoading = false;
        state.selectedReport = action.payload;
      })
      .addCase(fetchCandidateReport.rejected, (state, action) => {
        state.reportLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearEmployerMessages, clearSelectedReport } =
  employerSlice.actions;
export default employerSlice.reducer;
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  registerCompany,
  getCompanyProfile,
  updateCompanyProfile,
  uploadLogo,
  uploadBanner,
} from '../api/companyApi';

// Async thunks
export const fetchCompanyProfile = createAsyncThunk(
  'company/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getCompanyProfile();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const createCompany = createAsyncThunk(
  'company/create',
  async (companyData, { rejectWithValue }) => {
    try {
      const response = await registerCompany(companyData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const updateCompany = createAsyncThunk(
  'company/update',
  async (companyData, { rejectWithValue }) => {
    try {
      const response = await updateCompanyProfile(companyData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const uploadCompanyLogo = createAsyncThunk(
  'company/uploadLogo',
  async (file, { rejectWithValue }) => {
    try {
      const response = await uploadLogo(file);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const uploadCompanyBanner = createAsyncThunk(
  'company/uploadBanner',
  async (file, { rejectWithValue }) => {
    try {
      const response = await uploadBanner(file);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const companySlice = createSlice({
  name: 'company',
  initialState: {
    profile: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearProfile: (state) => {
      state.profile = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch profile
      .addCase(fetchCompanyProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCompanyProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        state.error = null;
      })
      .addCase(fetchCompanyProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create company
      .addCase(createCompany.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCompany.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        state.error = null;
      })
      .addCase(createCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update company
      .addCase(updateCompany.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCompany.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        state.error = null;
      })
      .addCase(updateCompany.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Upload logo
      .addCase(uploadCompanyLogo.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.logo_url = action.payload.logo_url;
        }
      })
      // Upload banner
      .addCase(uploadCompanyBanner.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.banner_url = action.payload.banner_url;
        }
      });
  },
});

export const { clearError, clearProfile } = companySlice.actions;
export default companySlice.reducer;


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { hospitalAPI } from '../../services/api';

const initialState = {
  hospitals: [],
  selectedHospital: null,
  loading: false,
  error: null,
};

export const fetchHospitals = createAsyncThunk(
  'hospitals/fetchHospitals',
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await hospitalAPI.getHospitals(params);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch hospitals');
    }
  }
);

export const fetchHospital = createAsyncThunk(
  'hospitals/fetchHospital',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await hospitalAPI.getHospital(id);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch hospital');
    }
  }
);

const hospitalSlice = createSlice({
  name: 'hospitals',
  initialState,
  reducers: {
    clearSelectedHospital: (state) => {
      state.selectedHospital = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHospitals.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchHospitals.fulfilled, (state, action) => {
        state.loading = false;
        state.hospitals = action.payload.data;
      })
      .addCase(fetchHospitals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchHospital.fulfilled, (state, action) => {
        state.selectedHospital = action.payload;
      });
  },
});

export const { clearSelectedHospital } = hospitalSlice.actions;
export const selectHospitals = (state) => state.hospitals.hospitals;

export default hospitalSlice.reducer;

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getCredentials } from '../api/credentialsApi';
import type { Credential } from '../types/credential';

export type CredentialsStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

interface CredentialsState {
  items: Credential[];
  status: CredentialsStatus;
  error: string | null;
}

const initialState: CredentialsState = {
  items: [],
  status: 'idle',
  error: null
};

export const fetchCredentials = createAsyncThunk(
  'credentials/fetchCredentials',
  async () => getCredentials()
);

const credentialsSlice = createSlice({
  name: 'credentials',
  initialState,
  reducers: {
    clearCredentials(state) {
      state.items = [];
      state.status = 'idle';
      state.error = null;
    }
  },
  extraReducers(builder) {
    builder
      .addCase(fetchCredentials.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCredentials.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchCredentials.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong.';
      });
  }
});

export const { clearCredentials } = credentialsSlice.actions;
export default credentialsSlice.reducer;
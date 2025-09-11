import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import type { ContentItem } from '../../types';

export interface ContentsState {
  all: ContentItem[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ContentsState = {
  all: [],
  status: 'idle',
  error: null,
};

const API_URL = 'https://closet-recruiting-api.azurewebsites.net/api/data'

export const fetchAllContents = createAsyncThunk('contents/fetchAll', async () => {
  const resp = await axios.get<ContentItem[]>(API_URL);
  return resp.data;
});

const contentsSlice = createSlice({
  name: 'contents',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllContents.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAllContents.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.all = action.payload ?? [];
      })
      .addCase(fetchAllContents.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Unknown error';
      });
  },
});

export default contentsSlice.reducer;
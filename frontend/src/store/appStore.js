import { createSlice } from '@reduxjs/toolkit';

export const appStore = createSlice({
  name: 'appStore',
  initialState: {
    loading: false,
    specialities: [],
    value: 0
  },
  reducers: {
    setLoading: (state) => {
      state.loading = !state.loading;
    },
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
  /*extraReducers:  (builder) => {
    builder
        .addCase(specialityThunk.pending, (state) => {
          state.loading = true
        })
        .addCase(specialityThunk.fulfilled, (state, action) => {
          state.loading = false
          state.specialities = action.payload
        })
        .addCase(specialityThunk.rejected, (state) => {
          state.loading = false
        })
  }*/
});

export const { setLoading, increment, decrement, incrementByAmount } = appStore.actions;

export default appStore.reducer;

import { createSlice } from '@reduxjs/toolkit';

type UIState = {
  isRemoteOpen: boolean; // true/false
};

const initialState: UIState = {
  isRemoteOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleRemote(state) {
      state.isRemoteOpen = !state.isRemoteOpen;
    },
    openRemote(state) {
      state.isRemoteOpen = true;
    },
    closeRemote(state) {
      state.isRemoteOpen = false;
    },
  },
});

export const { toggleRemote, openRemote, closeRemote } = uiSlice.actions;

// انتخاب‌گرها (selectors)
export const selectIsRemoteOpen = (state: { ui: UIState }) => state.ui.isRemoteOpen;

export default uiSlice.reducer;

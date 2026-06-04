import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ToggleState {
  value: boolean;
}

const initialState: ToggleState = {
  value: false, // مقدار اولیه
};

const toggleSlice = createSlice({
  name: "crudModals",
  initialState,
  reducers: {
    setToggle(state, action: PayloadAction<boolean>) {
      state.value = action.payload;
    },
    toggle(state) {
      state.value = !state.value;
    },
    setTrue(state) {
      state.value = true;
    },
    setFalse(state) {
      state.value = false;
    },
  },
});

export const { setToggle, toggle, setTrue, setFalse } = toggleSlice.actions;
export default toggleSlice.reducer;

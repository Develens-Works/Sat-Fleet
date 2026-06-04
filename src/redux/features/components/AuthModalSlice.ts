import { createSlice } from "@reduxjs/toolkit";

interface Notif {
  id: string | number;
  message: string;
}

interface AuthModalState {
  isOpen: boolean;
  formType: string;
  isSmsInputOpen: boolean;
  notifs: Notif[];
}

const initialState: AuthModalState = {
  isOpen: false,
  formType: "login",
  isSmsInputOpen: false,
  notifs: [],
};

const AuthModalSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    toggleAuthModal: (state, action) => {
      state.isOpen = action.payload;
    },
    setFormType: (state, action) => {
      state.formType = action.payload;
    },
    toggleSmsInput: (state, action) => {
      state.isSmsInputOpen = action.payload;
    },
    setNotifs: (state, action) => {
      const { id, message } = action.payload;
      if (!state.notifs.some((notif) => notif.id === id)) {
        state.notifs.push({ id, message });
      }
    },
    removeNotifs: (state, action) => {
      const { id } = action.payload;
      state.notifs = state.notifs.filter((notif) => notif.id !== id);
    },
  },
});

export const {
  toggleAuthModal,
  setFormType,
  toggleSmsInput,
  setNotifs,
  removeNotifs,
} = AuthModalSlice.actions;
export default AuthModalSlice.reducer;

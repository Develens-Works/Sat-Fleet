import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  id: null,
  phone_number: null,
  user_thumbnail: null,
  first_name: null,
  last_name: null,
  email: null,
  country: null,
  shire: null,
  city: null,
};

const profileSlice = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    clearProfile: () => ({ ...initialState }),
    setProfileDetails: (state, action) => {
      return {
        ...state,
        ...action.payload,
      };
    },
    setProfileImageUrl: (state, action) => {
      state.user_thumbnail = action.payload;
    },
  },
});

export const { setProfileDetails, setProfileImageUrl, clearProfile } =
  profileSlice.actions;

export default profileSlice.reducer;

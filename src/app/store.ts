import { configureStore } from "@reduxjs/toolkit";
import toggleSlice from "@/redux/features/modal/toggleSlice";
import userSlice from "@/redux/features/auth/auth.slice";
import profileSlice from "@/redux/features/auth/auth.profile";
import AuthModalSlice from "@/redux/features/components/AuthModalSlice";
import userFarmsSlice from "@/redux/features/userFarmsSlice";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

/* =====================
   Store
===================== */
export const store = configureStore({
  reducer: {
    crudModals: toggleSlice,
    auth: userSlice,
    userProfile: profileSlice,
    authSlice: AuthModalSlice,
    userFarms: userFarmsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // اگر توی state payload غیر serializable داری
    }),
});
// https://gateway.dlander.com/farming/farms/?page=1&size=15
// https://gateway.dlander.com/farming/farms/?page=1&size=15
/* =====================
   Types
===================== */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

/* =====================
   Typed hooks
===================== */
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

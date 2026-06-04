import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/* =====================
   Types
===================== */
interface Farm {
  id: string | number;
  name: string;
  is_selected?: boolean;
  is_deleted?: boolean;
  [key: string]: any;
}

interface UserFarmsState {
  hasMore: boolean;
  loading: boolean;
  farms: Farm[];
  activeField: Farm | null;
  defaultFarm: Farm | null;
  pageIndex: number;
  count: number;
  farmingFieldsLoading: boolean;
}

/* =====================
   Initial State
===================== */
const initialState: UserFarmsState = {
  hasMore: true,
  farms: [],
  farmingFieldsLoading: false,
  activeField: null,
  defaultFarm: null,
  pageIndex: 1,
  count: 0,
  loading: true,
};

/* =====================
   Slice
===================== */
const userFarmsSlice = createSlice({
  name: "userFarms",
  initialState,
  reducers: {
    setHasMoreField: (state, action: PayloadAction<boolean>) => {
      state.hasMore = action.payload;
    },

    setFetched: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setCreatedFarm: (state, action: PayloadAction<Farm>) => {
      state.farms.unshift(action.payload);  // اضافه کردن فارم جدید به ابتدای لیست
      state.activeField = action.payload;
    },

    setFarmingFieldsLoading: (state, action: PayloadAction<boolean>) => {
      state.farmingFieldsLoading = action.payload;
    },

    setDefaultFarm: (state, action: PayloadAction<Farm>) => {
      state.defaultFarm = action.payload;
    },

    clearFarmList: (state) => {
      state.farms = [];
      state.pageIndex = 1;
    },

    pushField: (state, action: PayloadAction<Farm[]>) => {
      const active = action.payload.find((item) => item.is_selected);
      const farms = action.payload.filter((item) => !item.is_deleted);
      state.pageIndex += 1;
      state.farms = [...state.farms, ...farms];
      if (active) {
        state.activeField = active;
      }
    },
  },
});

export const {
  setHasMoreField,
  pushField,
  setFetched,
  setDefaultFarm,
  clearFarmList,
  setFarmingFieldsLoading,
  setCreatedFarm,
} = userFarmsSlice.actions;

export default userFarmsSlice.reducer;

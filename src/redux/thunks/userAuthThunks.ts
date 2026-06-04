// hooks/useAccount.ts
import { AppDispatch, RootState } from "@/app/store";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setProfileDetails } from "../features/auth/auth.profile";
import userApiService from "@/Apis/config/axiosConfig";

type AccountDetailResult = {
  id: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  user_thumbnail: string;
  email: string;
  country: string;
  shire: string;
  city: string;
};

type AccountDetailResponse = {
  validationMessage: Array<{ statusCode: number; message: string }>;
  result: AccountDetailResult;
  resultStatus: number;
};

type UpdateAccountPayload = Partial<{
  first_name: string;
  last_name: string;
  phone_number: string;
  email: string;
  country: string;
  shire: string;
  city: string;
  user_thumbnail: string;
}>;

export const getDetailsThunk = createAsyncThunk<
  AccountDetailResult,
  void,
  { dispatch: AppDispatch; state: RootState; rejectValue: string }
>("userProfile/getDetails", async (_, { dispatch, rejectWithValue }) => {
  try {
    const res = await userApiService.get<AccountDetailResponse>("/account/detail");

    const statusCode = res.data?.validationMessage?.[0]?.statusCode;

    if (statusCode === 200 && res.data.result) {
      dispatch(setProfileDetails(res.data.result));
      return res.data.result;
    }

    return rejectWithValue(res.data?.validationMessage?.[0]?.message ?? "Request failed");
  } catch (err: any) {
    return rejectWithValue(
      err?.response?.data?.message ?? err?.message ?? "Unknown error"
    );
  }
});

const useAccount = () => {
  // ✅ همان اسم که خواستی
  const getDetails = getDetailsThunk;

  const updateAccount = async (data: UpdateAccountPayload) => {
    try {
      const response = await userApiService.put("/account/update", { ...data });
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  return {
    getDetails,
    updateAccount,
  };
};

export default useAccount;

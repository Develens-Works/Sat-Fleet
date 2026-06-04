import { createAsyncThunk } from "@reduxjs/toolkit";
import { clearRequest } from "../features/auth/auth.slice";
import { toggleAuthModal } from "../features/components/AuthModalSlice";
import type { AppDispatch, RootState } from "@/app/store";
import { pushField, setCreatedFarm, setFarmingFieldsLoading, setHasMoreField } from "../features/userFarmsSlice";
import { toast } from "react-toastify";
import { toastOptions } from "@/utils/statics";
import userApiService from "@/Apis/config/axiosConfig";

/* =====================
   Types
===================== */
export interface ValidationMessage {
  statusCode: number;
  message?: string;
}

export interface Farm {
  id: string | number;
  name: string;
  is_selected?: boolean;
  is_deleted?: boolean;
  [key: string]: any;
}

export interface FetchFarmsResult {
  total: number;
  data: Farm[];
}

interface FleetData {
  name: string;
  org_id: string;
  device_id: string;
  sensor_data: object;
  planning_status: string;
  maintenance_status: string;
}

interface operatorData {
  user_id: string;
  org_id: string;
}

interface FleetResponse {
  data: {
    result: string | null;
    validationMessage?: { message: string };
  };
}

interface CreateFarmPayload {
  name: string;
  [key: string]: any;
}

interface CreateFarmResponse {
  result?: Farm;
  validationMessage: ValidationMessage[];
}

export interface FetchFarmsResponse {
  result: FetchFarmsResult | null;
  validationMessage: ValidationMessage[];
  resultStatus: number;
}

interface RegisterActionPayload {
  request: {
    url: string;
    method: "POST";
  };
  validationMessage: ValidationMessage[];
}

interface FleetActionPayload {
  request: {
    url: string;
    method: "POST";
  };
}

/* =====================
   Thunk
===================== */
export const registerUser = createAsyncThunk<
  void, // return type
  void, // argument type
  {
    dispatch: AppDispatch;
    state: RootState;
    rejectValue: string;
  }
>("userAuth/registerUser", async (_, { dispatch, rejectWithValue }) => {
  try {
    // Dispatching a custom action
    const res = await dispatch({
      type: "register-fazayesh-user",
      payload: {
        request: {
          url: "/access-manager/register-fazayesh-user",
          method: "POST",
        },
      } as RegisterActionPayload,
    });

    const validationMsg = res.payload.validationMessage[0];

    if (validationMsg.statusCode === 200) {
      dispatch(toggleAuthModal(false));
      dispatch(clearRequest());
    } else {
      return rejectWithValue("Registration failed");
    }
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Unknown error"
    );
  }
});

export const registerFleet = createAsyncThunk<
  void, // return type
  FleetData, // argument type - اطلاعات ناوگان
  {
    dispatch: AppDispatch;
    state: RootState;
    rejectValue: string;
  }
>("registerFleet", async (fleetData, { rejectWithValue }) => {
  try {
    // ارسال درخواست POST به سرور با استفاده از userApiService
    const response = await userApiService.post<FleetResponse>("/fleets", fleetData);

    // بررسی نتایج دریافتی از سرور
    // if (response?.data?.result) {
      // اگر پاسخ موفقیت‌آمیز باشد، می‌توان اقدامات دیگری انجام داد
    //   return;
    // } else if (response?.data?.result === null && response?.data?.validationMessage?.message) {
      // در صورتی که نتیجه null باشد، پیامی از validationMessage ارسال می‌شود
      // toast.error(response?.data?.validationMessage.message, {
      //   position: toast.POSITION.TOP_RIGHT,
      // });
    // }
    
  } catch (error: any) {
    console.error('Error registering fleet:', error.response?.status);
    // در صورت بروز خطا، پیام خطا را برمی‌گردانیم
    return rejectWithValue(
      error?.response?.data?.message || 'Unknown error' // ارسال پیام خطا در صورت بروز مشکل
    );
  }
});

export const registerOperator = createAsyncThunk<
  void, // return type
  operatorData, // argument type - اطلاعات
  {
    dispatch: AppDispatch;
    state: RootState;
    rejectValue: string;
  }
>("registerOperators", async (operatorData, { rejectWithValue }) => {
  try {
    // ارسال درخواست POST به سرور با استفاده از userApiService
    const response = await userApiService.post<FleetResponse>("/operators", operatorData);

  } catch (error: any) {
    console.error('Error registering operator:', error.response?.status);
    // در صورت بروز خطا، پیام خطا را برمی‌گردانیم
    return rejectWithValue(
      error?.response?.data?.message || 'Unknown error' // ارسال پیام خطا در صورت بروز مشکل
    );
  }
});

export const fetchFarms = createAsyncThunk<
  FetchFarmsResponse, // return type
  number,             // page
  {
    dispatch: AppDispatch;
    state: RootState;
    rejectValue: string;
  }
>(
  "userFarms/fetchFarms",
  async (page, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setFarmingFieldsLoading(true));

      const response = await userApiService.get<FetchFarmsResponse>(
        `/farming/farms/?page=${page}&size=15`
      );

      const { result, validationMessage } = response.data;

      /* ❌ backend error */
      if (validationMessage?.[0]?.statusCode === 500) {
        toast.error(
          validationMessage[0].message ?? "Server error",
          toastOptions
        );
        return rejectWithValue("Server error");
      }

      /* ❌ no data */
      if (!result || result.data.length === 0) {
        dispatch(setHasMoreField(false));
        return response.data;
      }

      /* ✅ filter deleted farms */
      const farms = result.data.filter(f => !f.is_deleted);

      dispatch(pushField(farms));

      /* ✅ active / default farm */
      const pathname = window.location.pathname;
      // const path = pathname.split("/")[2];

      // if (path) {
      //   const activeFarm = farms.find(f => String(f.id) === path);
      //   if (activeFarm) {
      //     dispatch(pushField([activeFarm]));
      //   }
      // } else {
      //   const defaultFarm = farms.find(f => f.is_selected);
      //   if (defaultFarm) {
      //     dispatch(pushField([defaultFarm]));
      //   }
      // }

      return response.data;
    } catch (error) {
      console.error("Error fetching farms:", error);
      dispatch(setHasMoreField(false));

      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error"
      );
    } finally {
      dispatch(setFarmingFieldsLoading(false));
    }
  }
);

export const createFarm = createAsyncThunk<
  CreateFarmResponse,
  CreateFarmPayload,
  { dispatch: AppDispatch; state: RootState; rejectValue: string }
>("userFarms/createFarm", async (data, { dispatch, rejectWithValue }) => {
  try {
    dispatch(setFarmingFieldsLoading(true));

    const response = await userApiService.post<CreateFarmResponse>(
      "/farming/farms/",
      data
    );

    const payloadData = response.data;
    const { result, validationMessage } = payloadData;
    const { statusCode, message } = validationMessage?.[0] ?? {};

    if (result) dispatch(setCreatedFarm(result));

    if ((statusCode === 200 || statusCode === 201) && message) {
      toast.success(message, toastOptions);
    } else if (message) {
      toast.warning(message, toastOptions);
    }

    return payloadData;
  } catch (error: any) {
    const msg =
      error?.response?.data?.validationMessage?.[0]?.message ||
      error?.response?.data?.message ||
      error?.message ||
      "Unknown error";

    return rejectWithValue(msg);
  } finally {
    dispatch(setFarmingFieldsLoading(false));
  }
});


import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { digitsFaToEn } from '@/utils/digitsFaToEn';
import { BASE_URL } from "@/Apis/endpoints/URLs";

type LoginDto = {
  phone_number: string;
  password: string;
};

type signup = {
  phone_number: string;
  country_phone_code: string;
};

export const loginThunk = createAsyncThunk<
  // return type
  { access: string; refresh: string },
  // arg type
  LoginDto,
  // thunkApi type
  { rejectValue: string }
>('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${BASE_URL}/account/signin`, {
      phone_number: digitsFaToEn(data.phone_number),
      password: digitsFaToEn(data.password),
    });

    const errorCode = res.data.validationMessage?.[0]?.statusCode;

    if (errorCode !== 200) {
      return rejectWithValue(res.data.result || 'خطا در ورود');
    }

    return {
      access: res.data.result.access,
      refresh: res.data.result.refresh,
    };
  } catch (err: any) {
    return rejectWithValue('خطا در ارتباط با سرور');
  }
});

export const signupThunk = createAsyncThunk<
  // return type
  { access: string; refresh: string },
  // arg type
  signup,
  // thunkApi type
  { rejectValue: string }
>('auth/signup', async (data, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${BASE_URL}/account/signup-otp-generation?operation=signup`, {
      phone_number: digitsFaToEn(data.phone_number),
      country_phone_code: digitsFaToEn(data.country_phone_code),
    });

    const errorCode = res.data.validationMessage?.[0]?.statusCode;

    if (errorCode !== 200) {
      return rejectWithValue(res.data.result || 'خطا در ورود');
    }

    return {
      access: res.data.result.access,
      refresh: res.data.result.refresh,
    };
  } catch (err: any) {
    return rejectWithValue('خطا در ارتباط با سرور');
  }
});

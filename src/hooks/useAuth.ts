import userApiService from "@/Apis/config/axiosConfig";
import { BASE_URL } from "@/Apis/endpoints/URLs";
import axios, { AxiosError, AxiosResponse } from "axios";

/* =====================
   Types
===================== */
interface AuthTokens {
    access: string;
    refresh: string;
}

interface SignInPayload {
    username?: string;
    email?: string;
    password: string;
}

const useAuth = () => {
    const getAuthToken = () => {
        return localStorage.getItem("_auth");
    };

    const getRefreshToken = () => {
        return localStorage.getItem("_refresh");
    };

    const setAuthTokens = (token: AuthTokens): void => {
        localStorage.setItem("_auth", token.access);
        localStorage.setItem("_refresh", token.refresh);
    };

    /* =====================
       Verify token
    ===================== */
    const VerifyToken = async (
        token: string
    ): Promise<AxiosResponse> => {
        try {
            const response = await axios.post(
                `${BASE_URL}/api/token/verify/${token}`
            );
            return response;
        } catch (error) {
            const err = error as AxiosError;
            throw err;
        }
    };

    /* =====================
       Sign in
    ===================== */
    const SignIn = async (
        data: SignInPayload
    ): Promise<AxiosResponse> => {
        try {
            const response = await axios.post(
                `${BASE_URL}/account/signin`,
                data
            );

            return response;
        } catch (error) {
            const err = error as AxiosError;
            throw err;
        }
    };

    /* =====================
       Sign out
    ===================== */
    const SignOut = async (): Promise<void> => {
        try {
            await userApiService.post("/account/signout");
            localStorage.removeItem("_auth");
            localStorage.removeItem("_refresh");
        } catch (error) {
            const err = error as AxiosError;
            console.error("signout failed", err);
        }
    };

    return {
        VerifyToken,
        SignIn,
        SignOut,
        getAuthToken,
        getRefreshToken,
        setAuthTokens,
    };
};
export default useAuth;

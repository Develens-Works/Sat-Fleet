import { useState } from 'react';
import { AnimatePresence, motion } from "framer-motion";
import LabelInput from '../low-level/LabelInput';
import { useSelector } from 'react-redux';
import useAuth from '@/hooks/useAuth';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import userApiService from '@/Apis/config/axiosConfig';
import useYupValidationResolver from '@/hooks/useYupValidationResolver';
import { SignInSchema } from '@/utils/formValidators';
import LazyImage from '../low-level/LazyImage';
import { ScaleLoader } from "react-spinners";
import { toast } from "react-toastify";
import { toastOptions } from '@/utils/statics';
import { setIsAuthorized, setLastLogin, setLoggedIn, setTokens } from '@/redux/features/auth/auth.slice';
import { setProfileDetails } from '@/redux/features/auth/auth.profile';
import { registerUser } from '@/redux/thunks/userFarmsThunks';
import { useAppDispatch } from '@/app/store';
import { toggleAuthModal } from '@/redux/features/components/AuthModalSlice';

export default function Login() {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [isCaptchaNeeded, setIsCaptchaNeeded] = useState(false);
  const [captchUrl, setCaptchUrl] = useState("");

  // redux
  const { SignIn, setAuthTokens } = useAuth();
  const { t } = useTranslation();
  const resolver = useYupValidationResolver(SignInSchema);
  const {
    handleSubmit,
    register,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver,
  });
  const generateCaptcha = async () => {
    if (watch("captcha_code") == "") {
      const response = await userApiService.get(
        "account/generate_captcha?refresh=true"
      );
      const result = response.data.result;
      setValue("captcha_id", result.captcha_id);
      setCaptchUrl(result.captcha_image);
    }
  };

  const Login = async (data: any) => {
    setIsLoading(true);

    try {
      const response = await SignIn(data);
      const result = response.data.result;
      const statusCode = response.data.validationMessage[0].statusCode;
      const message = response.data.validationMessage[0].message;

      if (statusCode === 404) {
        toast.error(message, toastOptions);
        setIsLoading(false);
      } else if (statusCode >= 200 && statusCode <= 299) {
        setAuthTokens(result);
        dispatch(
          setTokens({
            accessToken: result.access,
            refreshToken: result.refresh,
          })
        );
        result.account_detail &&
          dispatch(setProfileDetails(result.account_detail));
        dispatch(setLastLogin(new Date().getTime()));
        dispatch(setLoggedIn(true));
        dispatch(setIsAuthorized(true));
        // dispatch(fetchFarms(userFarms.pageIndex));
        dispatch(registerUser());
        dispatch(toggleAuthModal(false));
      } else if (statusCode === 403) {
        if (message === "Try again") {
          toast.error(t("messages.try_again"), toastOptions);
          setValue("captcha_code", "");
        } else if (message === "captcha should be provided") {
          toast.error(t("messages.capcha_code"), toastOptions);
        }
        setValue("captcha_id", result.captcha_id);
        setIsCaptchaNeeded(true);
        setCaptchUrl(result.captcha_image);
      }
    } catch (error) {
      console.log("first", error);
      toast.error(t("messages.problem_login"), toastOptions);

      if (data.captcha_code.length < 6 && data.captcha_code.length >= 1) {
        toast.error(t("messages.capcha_code"), toastOptions);
      } else if (data.captcha_code.length > 6) {
        toast.error(t("messages.capcha_code"), toastOptions);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form dir="rtl" className="space-y-4" onSubmit={handleSubmit(Login)}>
        <AnimatePresence>
          <LabelInput
            name="phone_number"
            register={register}
            label={t("profile_buttons.phone_number")}
            error={errors.phone_number}
            type="tel"
            inputMode="numeric"
            placeholder="0912...."
            key={"phoneNumberInLogin"}
          />
          <LabelInput
            name="password"
            register={register}
            label={t("profile_buttons.password")}
            error={errors.password}
            placeholder="********"
            dir="ltr"
            type="password"
            key={"passwordInLogin"}
          />
          {isCaptchaNeeded && (
            <LabelInput
              name={"captcha_code"}
              register={register}
              error={errors.captcha_code}
              label={t("profile_buttons.captchaCode")}
              type="text"
              inputMode="numeric"
              placeholder="1234..."
            />
          )}
          {captchUrl && (
            <LazyImage
              wrapperClassName={"w-full"}
              className={"w-full"}
              src={`data:image/png;base64,${captchUrl}`}
              alt={t("profile_buttons.captchaCode")}
            />
          )}
          <motion.button
            key={"buttonInLogin"}
            className="w-full rounded-lg bg-green-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800 transform transition duration-[50ms] ease-in-out active:translate-y-[5px] shadow-md hover:shadow-lg"
            type="submit"
            disabled={isLoading}
            onClick={generateCaptcha}
          >
            {isLoading ? (
              <ScaleLoader
                height={16}
                speedMultiplier={0.75}
                color="rgb(228 228 231 / 0.75)"
              />
            ) : watch("captcha_code") || watch("captcha_code") !== "" ? (
              t("profile_buttons.login")
            ) : (
              t("profile_buttons.new_captcha")
            )}
          </motion.button>
        </AnimatePresence>
      </form>
    </>
  );
}

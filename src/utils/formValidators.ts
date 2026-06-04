import * as Yup from "yup";
import L from "leaflet";
import { t } from "i18next";

export const SignInSchema = Yup.object().shape({
  phone_number: Yup.string()
    .required(() => t("validation_input.required_phone"))
    .length(11, () => t("validation_input.required_numb_phone"))
    .matches(/^09\d{9}$/, () => {
      return t("validation_input.failed_phone");
    }),
  password: Yup.string()
    .required(() => t("validation_input.required_password"))
    .min(6, () => t("validation_input.min_character"))
    .max(100, () => t("validation_input.max_character")),
});
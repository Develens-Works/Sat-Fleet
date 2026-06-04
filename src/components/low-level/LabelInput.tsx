import { motion } from "framer-motion";
import { Eye, EyeSlash } from "iconsax-react";
import { ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import { FieldError, UseFormRegister } from "react-hook-form";

const LabelInput = ({
  name,
  register,
  label,
  error,
  parentStyles,
  validationSechma = {},
  required = false,
  children,
  delay,
  styleInput,
  type,
  ...props
}: any) => {
  const [showPass, setShowPass] = useState(true);

  const handleShowPass = () => {
    setShowPass(!showPass);
  };
  const { i18n, t } = useTranslation();
  const lng = i18n.language;

  const validationRules = {
    ...validationSechma,
    ...(required && { required: typeof required === "string" ? required : t("validation_input.field_required") }),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 1.8, type: "spring", delay: delay }}
      className={`border-none ${parentStyles} relative`}
    >
      <label
        htmlFor={name}
        className={`mb-2 block text-sm font-medium text-gray-900 dark:text-white ${lng === "en" ? "text-left" : "text-right"} `}
      >
        {label}
      </label>
      <input
        {...(!props.disabled ? register(name, validationRules) : {})}
        className={`relative block w-full rounded-lg outline-none border border-gray-300 focus:border-gray-400 bg-gray-200 focus:bg-yellow-50 p-2.5 text-sm text-gray-900 focus:ring-gray-400 focus:shadow-inner dark:border-gray-500 dark:bg-gray-700 dark:text-gray-200 ${styleInput}  `}
        {...props}
        type={type === "password" && !showPass ? "text" : type}
        id={name}
      />
      {error && name === "password" ? (
        <span className="text-rose-500 text-xs">{t("validation_input.min_character")}</span>
      ) : (
        error && <span className="text-rose-500">{error.message}</span>
      )}
      {children}
      {name === "password" || name === "configPassword" ? (
        <button
          type="button"
          className={`cursor-pointer w-[2rem] absolute inset-0 ${error?.message && name === "password" ? "" : "mt-7"} mr-4 hover:opacity-70`}
          onClick={handleShowPass}
        >
          {showPass ? (
            <Eye size="1.5rem" color="#8B99B2" variant="Bold" />
          ) : (
            <EyeSlash size="1.5rem" color="#8B99B2" variant="Bold" />
          )}
        </button>
      ) : null}
    </motion.div>
  );
};

export default LabelInput;

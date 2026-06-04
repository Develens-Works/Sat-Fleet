import { useCallback } from "react";
import { AnyObjectSchema, ValidationError } from "yup";
import { FieldErrors, ResolverResult } from "react-hook-form";

const useYupValidationResolver = <T extends Record<string, any>>(
  validationSchema: AnyObjectSchema
) =>
  useCallback(
    async (data: T): Promise<ResolverResult<T>> => {
      try {
        const values = await validationSchema.validate(data, {
          abortEarly: false,
        });

        return {
          values,
          errors: {},
        };
      } catch (error) {
        const yupError = error as ValidationError;

        const formErrors: FieldErrors<T> = yupError.inner.reduce(
          (allErrors, currentError) => {
            if (!currentError.path) return allErrors;

            return {
              ...allErrors,
              [currentError.path]: {
                type: currentError.type ?? "validation",
                message: currentError.message,
              },
            };
          },
          {} as FieldErrors<T>
        );

        return {
          values: {},
          errors: formErrors,
        };
      }
    },
    [validationSchema]
  );

export default useYupValidationResolver;

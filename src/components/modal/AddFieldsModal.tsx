import { Fragment, useEffect } from "react";
import { useSelector } from "react-redux";
import { ScaleLoader } from "react-spinners";
import clsx from "clsx";
import { useForm } from "react-hook-form";
import { createFarm } from "@/redux/thunks/userFarmsThunks";
import { useAppDispatch } from "@/app/store";

interface AddFieldsModalProps {
  isOpen: boolean;
  onClose: () => void;
  region: number[][][] | null;
  t: any;
}

interface FormValues {
  name: string;
}

const AddFieldsModal: React.FC<AddFieldsModalProps> = ({
  isOpen,
  onClose,
  region,
  t,
}) => {
  const dispatch = useAppDispatch();

  // ✅ safe select
  const addModal = useSelector((state: any) => state.crudModals?.addModal);
  const isLoading = !!addModal?.isLoading;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {
    if (!region) return;

    const payload = {
      name: data.name || "نامشخص",
      region,
    };

    console.log(payload);
    
    dispatch(createFarm(payload));
    reset();
    onClose();
  };

  useEffect(() => {
    if (!isOpen) reset();
  }, [isOpen, reset]);

  if (!isOpen) return null;

  const lng = localStorage.getItem("i18nextLng");

  return (
    <Fragment>
      <div className="fixed inset-0 z-10">
        <div className="fixed inset-0 bg-black bg-opacity-25 backdrop-blur-sm" />
        <div className="flex min-h-full items-center justify-center p-4 text-center">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div
              className={`w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 ${
                lng === "en" ? "text-left" : "text-right"
              } align-middle shadow-xl transition-all dark:bg-zinc-800`}
            >
              <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-zinc-200">
                {t("inputs.add_farm")}
              </h3>

              <div className="mt-4">
                <input
                  type="text"
                  placeholder={t("inputs.add_name_farm")}
                  {...register("name", { required: t("inputs.name_required") })}
                  className="my-4 h-12 w-full rounded-md border border-borderColor bg-transparent p-4 text-zinc-800 outline-none dark:border-borderColor/30 dark:text-white"
                />
                {errors.name && (
                  <small className="text-red-500">{errors.name.message}</small>
                )}
                <p className="text-sm leading-6 text-gray-500 dark:text-zinc-400">
                  {t("inputs.desceription_modal_add")}
                </p>
              </div>

              <div className="mt-4 flex justify-between gap-4 children:w-full">
                <button
                  type="submit"
                  disabled={isLoading} // ✅
                  className={clsx(
                    "inline-flex justify-center rounded-md border border-transparent px-4 py-2 text-sm font-medium duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
                    isLoading
                      ? "cursor-not-allowed bg-zinc-800 text-white opacity-70 dark:bg-sky-600"
                      : "cursor-pointer bg-blue-100 text-blue-900 hover:bg-blue-200 dark:bg-blue-400 dark:hover:bg-blue-300"
                  )}
                >
                  {isLoading ? (
                    <ScaleLoader
                      height={16}
                      speedMultiplier={0.75}
                      color="rgb(228 228 231 / 0.75)"
                    />
                  ) : (
                    t("buttons_tooltip.add")
                  )}
                </button>

                <button
                  type="button"
                  className="inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 duration-300 hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:bg-blue-200 dark:hover:bg-blue-300"
                  onClick={() => {
                    reset();
                    onClose();
                  }}
                >
                  {t("buttons_tooltip.to_cancel")}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Fragment>
  );
};

export default AddFieldsModal;

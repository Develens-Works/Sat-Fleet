import { ToastOptions, Zoom } from "react-toastify";

export const toastOptions: ToastOptions = {
  position: "top-left",
  autoClose: 2500,
  hideProgressBar: true,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  transition: Zoom,
  rtl: true,
  theme: "colored",
  progress: undefined,
  className: "z-[88999999999999999] text-sm rounded-lg md:top-[36px] ",
};
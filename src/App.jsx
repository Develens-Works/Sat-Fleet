import { Routes, Route } from "react-router-dom";
import './App.css';
import Dashboard from "@/pages/dashboard";
import Layout from "@/components/layout/MainLayout";
import Fleet from "@/pages/fleet";
import Tracking from "@/pages/tracking";
import Maintenance from "@/pages/maintenance";
import Scheduling from "@/pages/scheduling";
import Reports from "@/pages/reports";
import Alerts from "@/pages/alerts";
import Settings from "@/pages/settings";
import Documents from "@/pages/documents";
import Operators from "@/pages/operators";
import Headersite from "@/components/layout/headersite";
import AuthModal from "@/components/modal/AuthModal";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useAppDispatch } from '@/app/store';
import { toggleAuthModal } from "@/redux/features/components/AuthModalSlice";
import { ToastContainer } from "react-toastify";

export default function App() {
  const dispatch = useAppDispatch();
  const { i18n } = useTranslation();
  const authSlice = useSelector((store) => store.authSlice);

  return (
    <div dir={i18n.language === "en" ? "ltr" : "rtl"} className="flex overflow-hidden flex-col w-full h-screen relative">
      <Headersite />
      <div className="z-[999]">
        <ToastContainer className="sm:ml-10 sm:mt-16 sm:w-3/4" />
      </div>
      <AuthModal
        open={authSlice?.isOpen}
        onClose={() => dispatch(toggleAuthModal(false))}
      />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="fleet" index element={<Fleet />} />
          <Route path="tracking" index element={<Tracking />} />
          <Route path="maintenance" index element={<Maintenance />} />
          <Route path="scheduling" index element={<Scheduling />} />
          <Route path="reports" index element={<Reports />} />
          <Route path="alerts" index element={<Alerts />} />
          <Route path="operators" index element={<Operators />} />
          <Route path="documents" index element={<Documents />} />
          <Route path="settings" index element={<Settings />} />
          {/* <Route path="items/:id" element={<Item />} /> */}
        </Route>
      </Routes>
    </div>
  );
}

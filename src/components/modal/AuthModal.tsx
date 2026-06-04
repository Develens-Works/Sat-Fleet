import { useState } from 'react';
import Login from './Login';
import Register from './SignUpForm';
import ForgotPassword from './ForgetRecovery';

type Mode = 'login' | 'register' | 'forgot';

export default function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [mode, setMode] = useState<Mode>('login');

  if (!open) return null;

  const renderForm = () => {
    switch (mode) {
      case 'login':
        return <Login />;
      case 'register':
        return <Register />;
      case 'forgot':
        return <ForgotPassword />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center bg-black/50">
      <div className="relative w-full max-w-sm rounded-2xl p-6 shadow-xl bg-bg text-fg">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        {renderForm()}

        <div className="flex justify-between mt-6 text-blue-600 ">
          {mode !== "login" && <button onClick={() => setMode('login')}>ورود</button>}
          {mode !== "register" && <button onClick={() => setMode('register')}>ثبت نام</button>}
          {mode !== "forgot" && <button onClick={() => setMode('forgot')}>فراموشی رمز</button>}
        </div>
      </div>
    </div>
  );
}

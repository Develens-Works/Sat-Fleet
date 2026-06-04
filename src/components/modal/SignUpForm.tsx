import { useAppDispatch } from '@/app/store';
import { signupThunk } from '@/redux/features/auth/auth.thunks';
import { useState } from 'react';

export default function Register() {
  const dispatch = useAppDispatch();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('رمز عبور و تأیید رمز عبور مطابقت ندارند!');
      return;
    }
    
    dispatch(
      signupThunk({
        phone_number: phone,
        country_phone_code: "98",
      })
    );
  };

  return (
    <div>
      <h2 className="mb-6 text-center text-xl font-semibold">ثبت نام</h2>
      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full rounded-lg border px-3 py-2 focus:border-blue-500 focus:outline-none"
          placeholder="شماره تلفن"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          type="password"
          className="w-full rounded-lg border px-3 py-2 focus:border-blue-500 focus:outline-none"
          placeholder="رمز عبور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          className="w-full rounded-lg border px-3 py-2 focus:border-blue-500 focus:outline-none"
          placeholder="تکرار رمز عبور"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
        >
          ثبت نام
        </button>
      </form>
    </div>
  );
}

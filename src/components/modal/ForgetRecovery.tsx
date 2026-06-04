import { useState } from 'react';

export default function ForgotPassword() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('فراموشی رمز عبور:', { phone, code });
  };

  return (
    <div>
      <h2 className="mb-6 text-center text-xl font-semibold">فراموشی رمز عبور</h2>
      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full rounded-lg border px-3 py-2 focus:border-blue-500 focus:outline-none"
          placeholder="شماره تلفن"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          className="w-full rounded-lg border px-3 py-2 focus:border-blue-500 focus:outline-none"
          placeholder="کد تأیید"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2 font-medium text-white hover:bg-blue-700"
        >
          بازیابی رمز
        </button>
      </form>
    </div>
  );
}

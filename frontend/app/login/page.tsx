'use client';
import { api, saveAuth } from '@/lib/api';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('seller@test.com');
  const [password, setPassword] = useState('123456');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const data: any = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      saveAuth(data.token, data.user);
      window.location.href = '/profile';
    } catch (e: any) { alert(e.message); }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={submit} className="rounded-[2rem] border bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-black">Вход</h1>
        <input className="mt-6 w-full rounded-2xl bg-slate-50 px-4 py-3" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input className="mt-3 w-full rounded-2xl bg-slate-50 px-4 py-3" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Пароль" type="password" />
        <button className="mt-6 w-full rounded-2xl bg-slate-900 px-4 py-3 font-bold text-white">Войти</button>
      </form>
    </main>
  );
}

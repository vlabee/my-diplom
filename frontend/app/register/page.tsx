'use client';
import { api, saveAuth } from '@/lib/api';
import { useState } from 'react';

export default function RegisterPage() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', phone: '', role: 'BUYER' });
  function set(key: string, value: string) { setForm({ ...form, [key]: value }); }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const data: any = await api('/auth/register', { method: 'POST', body: JSON.stringify(form) });
      saveAuth(data.token, data.user);
      window.location.href = '/profile';
    } catch (e: any) { alert(e.message); }
  }
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <form onSubmit={submit} className="rounded-[2rem] border bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-black">Регистрация</h1>
        <input className="mt-6 w-full rounded-2xl bg-slate-50 px-4 py-3" onChange={(e) => set('fullName', e.target.value)} placeholder="Имя или название продавца" />
        <input className="mt-3 w-full rounded-2xl bg-slate-50 px-4 py-3" onChange={(e) => set('email', e.target.value)} placeholder="Email" />
        <input className="mt-3 w-full rounded-2xl bg-slate-50 px-4 py-3" onChange={(e) => set('phone', e.target.value)} placeholder="Телефон" />
        <input className="mt-3 w-full rounded-2xl bg-slate-50 px-4 py-3" onChange={(e) => set('password', e.target.value)} placeholder="Пароль" type="password" />
        <select className="mt-3 w-full rounded-2xl bg-slate-50 px-4 py-3" value={form.role} onChange={(e) => set('role', e.target.value)}>
          <option value="BUYER">Покупатель</option>
          <option value="SELLER">Продавец</option>
        </select>
        <button className="mt-6 w-full rounded-2xl bg-slate-900 px-4 py-3 font-bold text-white">Зарегистрироваться</button>
      </form>
    </main>
  );
}

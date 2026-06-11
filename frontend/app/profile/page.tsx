'use client';
import { api, getUser } from '@/lib/api';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    setUser(getUser());
    api<any[]>('/orders').then(setOrders).catch(() => {});
    api<any[]>('/favorites').then(setFavorites).catch(() => {});
  }, []);

  if (!user) return <main className="mx-auto max-w-7xl px-4 py-10">Войдите в аккаунт.</main>;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black">Личный кабинет VBS parts</h1>
      <section className="mt-6 rounded-[2rem] border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold">Профиль</h2>
        <p className="mt-3"><b>Имя:</b> {user.fullName}</p><p><b>Email:</b> {user.email}</p><p><b>Роль:</b> {user.role}</p>
      </section>
      <section className="mt-6 rounded-[2rem] border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4"><h2 className="text-2xl font-bold">История заказов</h2><Link href="/cart" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white">Открыть корзину</Link></div>
        <div className="mt-4 space-y-3">{orders.map((o) => <div key={o.id} className="rounded-2xl bg-slate-50 p-4"><b>№{o.id}</b> — {o.part?.title} — {Number(o.totalPrice)} BYN — <span className="font-bold text-emerald-700">{o.status}</span><br/><span className="text-sm text-slate-500">Оплата: {o.paymentMethod || 'demo'} · Доставка: {o.deliveryAddress || 'не указана'}</span></div>)}{orders.length === 0 && <p className="text-slate-500">Заказов пока нет. После демо-оплаты они появятся здесь.</p>}</div>
      </section>
      <section className="mt-6 rounded-[2rem] border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold">Избранное</h2>
        <div className="mt-4 space-y-3">{favorites.map((f) => <div key={f.id} className="rounded-2xl bg-slate-50 p-4">{f.part?.title} — {Number(f.part?.price)} BYN</div>)}{favorites.length === 0 && <p className="text-slate-500">Избранных товаров пока нет.</p>}</div>
      </section>
    </main>
  );
}

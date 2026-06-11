'use client';
import { api } from '@/lib/api';
import { CreditCard, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

export default function CartPage() {
  const [items, setItems] = useState<any[]>([]);
  const [address, setAddress] = useState('г. Гродно, самовывоз / доставка по согласованию');
  const [method, setMethod] = useState('demo-card');
  const [paid, setPaid] = useState(false);

  async function load() { api<any[]>('/cart').then(setItems).catch(() => setItems([])); }
  useEffect(() => { load(); }, []);
  const total = useMemo(() => items.reduce((sum, i) => sum + Number(i.part?.price || 0) * i.quantity, 0), [items]);

  async function remove(id: number) { await api(`/cart/${id}`, { method: 'DELETE' }); await load(); }
  async function checkout() {
    try { await api('/cart/checkout/demo', { method: 'POST', body: JSON.stringify({ deliveryAddress: address, paymentMethod: method }) }); setPaid(true); setItems([]); }
    catch (e: any) { alert(e.message); }
  }

  if (paid) return <main className="mx-auto max-w-3xl px-4 py-16"><div className="rounded-[2rem] border bg-white p-10 text-center shadow-sm"><CreditCard className="mx-auto mb-4 text-emerald-600" size={46}/><h1 className="text-3xl font-black">Демо-оплата выполнена</h1><p className="mt-3 text-slate-600">Система оплаты не подключена реально, но сценарий оформления заказа работает. Товар переведён в статус проданного.</p><Link href="/profile" className="mt-6 inline-flex rounded-2xl bg-slate-900 px-6 py-3 font-bold text-white">Перейти в заказы</Link></div></main>;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black">Корзина</h1>
      <p className="mt-2 text-slate-600">После добавления в корзину товар исчезает из каталога. Если удалить его из корзины, он снова вернётся в магазин.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <section className="space-y-4">
          {items.map((item) => { const img = item.part?.images?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80'; return <div key={item.id} className="flex flex-col gap-4 rounded-3xl border bg-white p-4 shadow-sm sm:flex-row"><img src={img} className="h-40 w-full rounded-2xl object-cover sm:w-56"/><div className="flex-1"><h3 className="text-xl font-black">{item.part?.title}</h3><p className="mt-2 text-sm text-slate-600">{item.part?.brand} · {item.part?.model} · {item.part?.condition}</p><p className="mt-3 text-2xl font-black text-emerald-700">{Number(item.part?.price)} BYN</p></div><button onClick={() => remove(item.id)} className="h-fit rounded-2xl border px-4 py-3 text-sm font-bold hover:bg-slate-50"><Trash2 size={18}/></button></div> })}
          {items.length === 0 && <div className="rounded-3xl border border-dashed bg-white p-10 text-center text-slate-500">Корзина пуста. <Link href="/catalog" className="font-bold text-emerald-700">Перейти в каталог</Link></div>}
        </section>
        <aside className="h-fit rounded-[2rem] border bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black">Оформление</h2>
          <label className="mt-5 block text-sm font-bold">Способ оплаты</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)} className="mt-2 w-full rounded-2xl bg-slate-50 px-4 py-3"><option value="demo-card">Банковская карта онлайн — демо</option><option value="cash">Наличными при получении — демо</option><option value="erip">ЕРИП — демо</option></select>
          <label className="mt-5 block text-sm font-bold">Адрес / способ получения</label>
          <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="mt-2 h-24 w-full rounded-2xl bg-slate-50 px-4 py-3" />
          <div className="mt-5 flex items-center justify-between border-t pt-5"><span className="font-bold">Итого:</span><span className="text-2xl font-black">{total} BYN</span></div>
          <button disabled={items.length === 0} onClick={checkout} className="mt-5 w-full rounded-2xl bg-emerald-600 px-6 py-4 font-black text-white disabled:bg-slate-300">Оплатить демо-заказ</button>
          <p className="mt-3 text-xs leading-5 text-slate-500">Реальная оплата не подключается. Кнопка имитирует успешный платёж для демонстрации дипломного проекта.</p>
        </aside>
      </div>
    </main>
  );
}

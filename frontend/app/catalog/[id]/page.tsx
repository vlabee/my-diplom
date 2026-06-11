'use client';
import { api } from '@/lib/api';
import { ShoppingCart } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function PartPage() {
  const params = useParams();
  const [part, setPart] = useState<any>(null);

  useEffect(() => { api(`/parts/${params.id}`).then(setPart); }, [params.id]);

  async function addToCart() {
    try { await api(`/cart/${part.id}`, { method: 'POST' }); alert('Товар добавлен в корзину'); window.location.href = '/cart'; }
    catch (e: any) { alert(e.message); }
  }

  if (!part) return <main className="mx-auto max-w-7xl px-4 py-10">Загрузка...</main>;
  const image = part.images?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80';

  return (
    <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-2">
      <img src={image} alt={part.title} className="h-[460px] w-full rounded-[2rem] object-cover shadow-sm" />
      <section className="rounded-[2rem] border bg-white p-8 shadow-sm">
        <div className="text-sm font-semibold text-slate-500">{part.category?.name} · {part.city}</div>
        <h1 className="mt-3 text-4xl font-black leading-tight">{part.title}</h1>
        <div className="mt-5 text-3xl font-black text-emerald-700">{Number(part.price)} BYN</div>
        <p className="mt-5 leading-8 text-slate-700">{part.description}</p>
        <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4"><b>Марка:</b> {part.brand}</div>
          <div className="rounded-2xl bg-slate-50 p-4"><b>Модель:</b> {part.model}</div>
          <div className="rounded-2xl bg-slate-50 p-4"><b>Годы:</b> {part.yearFrom || '-'}–{part.yearTo || '-'}</div>
          <div className="rounded-2xl bg-slate-50 p-4"><b>Состояние:</b> {part.condition}</div>
        </div>
        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm"><b>Продавец:</b> {part.seller?.fullName}<br /><b>Телефон:</b> {part.seller?.phone || 'не указан'}</div>
        <button onClick={addToCart} className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-4 font-bold text-white hover:bg-slate-800"><ShoppingCart size={20}/>Добавить в корзину</button>
      </section>
    </main>
  );
}

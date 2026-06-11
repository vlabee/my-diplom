'use client';
import { api } from '@/lib/api';
import { Heart, MapPin, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export function PartCard({ part, onChanged }: { part: any; onChanged?: () => void }) {
  const image = part.images?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80';

  async function addFavorite() {
    try { await api(`/favorites/${part.id}`, { method: 'POST' }); alert('Добавлено в избранное'); }
    catch (e: any) { alert(e.message); }
  }

  async function addToCart() {
    try {
      await api(`/cart/${part.id}`, { method: 'POST' });
      alert('Товар добавлен в корзину');
      onChanged?.();
    } catch (e: any) { alert(e.message); }
  }

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/catalog/${part.id}`}><img src={image} alt={part.title} className="h-52 w-full object-cover" /></Link>
      <div className="p-5">
        <div className="mb-2 flex items-center justify-between text-sm text-slate-500"><span>{part.category?.name}</span><span className="flex items-center gap-1"><MapPin size={15} />{part.city}</span></div>
        <Link href={`/catalog/${part.id}`} className="block min-h-[54px] text-lg font-bold leading-6 hover:text-emerald-700">{part.title}</Link>
        <p className="mt-2 text-sm text-slate-600">{part.brand} · {part.model} · {part.condition}</p>
        <div className="mt-5 flex items-center justify-between">
          <div className="text-2xl font-black">{Number(part.price)} BYN</div>
          <div className="flex gap-2">
            <button onClick={addFavorite} className="rounded-xl border p-3 hover:bg-slate-50" title="В избранное"><Heart size={18} /></button>
            <button onClick={addToCart} className="rounded-xl bg-slate-900 p-3 text-white hover:bg-slate-800" title="В корзину"><ShoppingCart size={18} /></button>
          </div>
        </div>
      </div>
    </article>
  );
}

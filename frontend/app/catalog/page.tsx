'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { PartCard } from '@/components/PartCard';
import { Search } from 'lucide-react';

export default function CatalogPage() {
  const [parts, setParts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);

  async function loadParts() {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (categoryId) params.set('categoryId', categoryId);
    if (city) params.set('city', city);
    const data = await api<any[]>(`/parts?${params.toString()}`);
    setParts(data);
    setLoading(false);
  }

  useEffect(() => {
    api<any[]>('/categories').then(setCategories);
    loadParts();
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black">Каталог запчастей VBS parts</h1>
      <p className="mt-2 text-slate-600">Выберите подходящую б/у запчасть и добавьте её в корзину. После добавления товар временно исчезает из каталога.</p>

      <div className="mt-8 grid gap-3 rounded-3xl border bg-white p-4 shadow-sm md:grid-cols-[1fr_220px_220px_130px]">
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
          <Search size={20} className="text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Название, марка, модель" className="w-full bg-transparent" />
        </div>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="rounded-2xl bg-slate-50 px-4 py-3">
          <option value="">Все категории</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Город" className="rounded-2xl bg-slate-50 px-4 py-3" />
        <button onClick={loadParts} className="rounded-2xl bg-slate-900 px-5 py-3 font-bold text-white">Найти</button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {parts.map((part) => <PartCard key={part.id} part={part} onChanged={loadParts} />)}
      </div>
      {!loading && parts.length === 0 && <div className="mt-8 rounded-3xl border border-dashed p-10 text-center text-slate-500">Товары не найдены</div>}
    </main>
  );
}

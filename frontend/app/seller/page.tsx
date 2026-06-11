'use client';
import { api } from '@/lib/api';
import { useEffect, useState } from 'react';

export default function SellerPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ categoryId: '', title: '', description: '', brand: '', model: '', yearFrom: 2010, yearTo: 2020, condition: 'Б/у, хорошее состояние', price: 0, city: '', imageUrl: '' });
  function set(key: string, value: any) { setForm({ ...form, [key]: value }); }
  useEffect(() => { api<any[]>('/categories').then(setCategories); }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api('/parts', { method: 'POST', body: JSON.stringify({ ...form, categoryId: Number(form.categoryId), price: Number(form.price), yearFrom: Number(form.yearFrom), yearTo: Number(form.yearTo) }) });
      alert('Товар добавлен в каталог');
      window.location.href = '/catalog';
    } catch (e: any) { alert(e.message); }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <form onSubmit={submit} className="rounded-[2rem] border bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-black">Добавление запчасти в VBS parts</h1>
        <p className="mt-2 text-slate-600">Форма доступна пользователю с ролью SELLER.</p>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <select required className="rounded-2xl bg-slate-50 px-4 py-3" value={form.categoryId} onChange={(e) => set('categoryId', e.target.value)}>
            <option value="">Категория</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input required className="rounded-2xl bg-slate-50 px-4 py-3" placeholder="Название" onChange={(e) => set('title', e.target.value)} />
          <input required className="rounded-2xl bg-slate-50 px-4 py-3" placeholder="Марка" onChange={(e) => set('brand', e.target.value)} />
          <input required className="rounded-2xl bg-slate-50 px-4 py-3" placeholder="Модель" onChange={(e) => set('model', e.target.value)} />
          <input className="rounded-2xl bg-slate-50 px-4 py-3" placeholder="Год от" type="number" value={form.yearFrom} onChange={(e) => set('yearFrom', e.target.value)} />
          <input className="rounded-2xl bg-slate-50 px-4 py-3" placeholder="Год до" type="number" value={form.yearTo} onChange={(e) => set('yearTo', e.target.value)} />
          <input required className="rounded-2xl bg-slate-50 px-4 py-3" placeholder="Состояние" value={form.condition} onChange={(e) => set('condition', e.target.value)} />
          <input required className="rounded-2xl bg-slate-50 px-4 py-3" placeholder="Цена" type="number" onChange={(e) => set('price', e.target.value)} />
          <input required className="rounded-2xl bg-slate-50 px-4 py-3" placeholder="Город" onChange={(e) => set('city', e.target.value)} />
          <input className="rounded-2xl bg-slate-50 px-4 py-3" placeholder="Ссылка на фото" onChange={(e) => set('imageUrl', e.target.value)} />
        </div>
        <textarea required className="mt-3 h-32 w-full rounded-2xl bg-slate-50 px-4 py-3" placeholder="Описание" onChange={(e) => set('description', e.target.value)} />
        <button className="mt-6 rounded-2xl bg-slate-900 px-6 py-3 font-bold text-white">Добавить товар</button>
      </form>
    </main>
  );
}

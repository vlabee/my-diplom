'use client';

import { api, getUser } from '@/lib/api';
import { MessageSquarePlus, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'КЛ';
}

function formatDate(value: string) {
  try { return new Date(value).toLocaleDateString('ru-RU'); }
  catch { return value; }
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);

  async function loadReviews() {
    const data = await api<any[]>('/reviews');
    setReviews(data);
  }

  useEffect(() => {
    setUser(getUser());
    loadReviews().catch(() => setReviews([]));
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      alert('Чтобы оставить отзыв, сначала войдите в аккаунт покупателя. Можно использовать buyer@test.com / 123456.');
      return;
    }
    if (comment.trim().length < 10) {
      alert('Отзыв должен содержать минимум 10 символов.');
      return;
    }
    setLoading(true);
    try {
      await api('/reviews', { method: 'POST', body: JSON.stringify({ rating, comment }) });
      setComment('');
      setRating(5);
      await loadReviews();
      alert('Спасибо! Отзыв добавлен.');
    } catch (e: any) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
        <section>
          <h1 className="text-4xl font-black">Отзывы клиентов</h1>
          <p className="mt-3 max-w-3xl text-slate-600">
            В этом разделе покупатели могут оставить отзыв о работе сервиса VBS parts, удобстве поиска, качестве товара и оформлении заказа.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review) => {
              const name = review.author?.fullName || 'Покупатель';
              return (
                <article key={review.id} className="rounded-3xl border bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-sm font-black text-white">
                      {initials(name)}
                    </div>
                    <div>
                      <h3 className="font-black">{name}</h3>
                      <div className="flex text-amber-500">
                        {Array.from({ length: Number(review.rating) }).map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-slate-600">“{review.comment}”</p>
                  <div className="mt-4 text-xs text-slate-400">{formatDate(review.createdAt)}</div>
                </article>
              );
            })}
            {reviews.length === 0 && <div className="rounded-3xl border border-dashed bg-white p-8 text-slate-500">Отзывов пока нет. Будьте первым покупателем, который оставит отзыв.</div>}
          </div>
        </section>

        <aside className="h-fit rounded-[2rem] border bg-white p-7 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <MessageSquarePlus size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black">Оставить отзыв</h2>
              <p className="text-sm text-slate-500">Отзыв появится на странице сразу после отправки.</p>
            </div>
          </div>

          <form onSubmit={submit} className="mt-6">
            <label className="block text-sm font-bold text-slate-700">Оценка</label>
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="mt-2 w-full rounded-2xl bg-slate-50 px-4 py-3 outline-none ring-1 ring-slate-200 focus:ring-emerald-500">
              <option value={5}>5 — отлично</option>
              <option value={4}>4 — хорошо</option>
              <option value={3}>3 — нормально</option>
              <option value={2}>2 — есть замечания</option>
              <option value={1}>1 — плохо</option>
            </select>

            <label className="mt-5 block text-sm font-bold text-slate-700">Текст отзыва</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Например: быстро нашёл нужную деталь, оформление заказа удобное..."
              className="mt-2 h-36 w-full rounded-2xl bg-slate-50 px-4 py-3 outline-none ring-1 ring-slate-200 focus:ring-emerald-500"
            />

            <button disabled={loading} className="mt-5 w-full rounded-2xl bg-slate-900 px-6 py-4 font-black text-white hover:bg-slate-800 disabled:bg-slate-400">
              {loading ? 'Отправка...' : 'Опубликовать отзыв'}
            </button>
            {!user && <p className="mt-3 text-xs leading-5 text-slate-500">Для отправки отзыва нужно войти в аккаунт покупателя. Тестовый вход: buyer@test.com / 123456.</p>}
          </form>
        </aside>
      </div>
    </main>
  );
}

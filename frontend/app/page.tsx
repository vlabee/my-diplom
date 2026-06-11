import Link from 'next/link';
import { CheckCircle2, Recycle, Search, ShieldCheck, Star, Truck, WalletCards } from 'lucide-react';

const modules = [
  { title: 'Каталог', href: '/catalog', icon: Search, text: 'Поиск и фильтрация запчастей по марке, модели, городу и категории.' },
  { title: 'Доставка', href: '/delivery', icon: Truck, text: 'Условия получения, самовывоз, доставка по городу и области.' },
  { title: 'Отзывы', href: '/reviews', icon: Star, text: 'Мнения покупателей и примеры успешных заказов.' },
  { title: 'О компании', href: '/about', icon: ShieldCheck, text: 'Информация о проекте, преимуществах и принципах работы сервиса.' },
];

export default function HomePage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-5 inline-flex rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-200 ring-1 ring-emerald-400/20">Проверенные запчасти</div>
            <h1 className="text-5xl font-black leading-tight tracking-tight md:text-6xl">VBS parts — маркетплейс запчастей вторичного использования</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Сервис помогает продавцам размещать б/у автозапчасти, а покупателям — быстро находить нужные детали, добавлять их в корзину и оформлять демо-заказ.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/catalog" className="rounded-2xl bg-white px-6 py-3 font-bold text-slate-900 hover:bg-slate-100">Открыть каталог</Link>
              <Link href="/seller" className="rounded-2xl border border-white/20 px-6 py-3 font-bold hover:bg-white/10">Разместить запчасть</Link>
            </div>
            <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15">
                <Search className="mb-3 text-emerald-400" />
                <div className="text-lg font-black">Удобный подбор</div>
                <div className="mt-2 text-sm leading-5 text-slate-300">по марке, модели, категории и городу</div>
              </div>
              <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15">
                <WalletCards className="mb-3 text-emerald-400" />
                <div className="text-lg font-black">Выгодная покупка</div>
                <div className="mt-2 text-sm leading-5 text-slate-300">б/у детали помогают снизить расходы</div>
              </div>
              <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/15">
                <Recycle className="mb-3 text-emerald-400" />
                <div className="text-lg font-black">Повторное использование</div>
                <div className="mt-2 text-sm leading-5 text-slate-300">меньше отходов и лишней утилизации</div>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] bg-white/10 p-6 ring-1 ring-white/15">
            <div className="grid gap-5 sm:grid-cols-2">
              {modules.map((m) => <Link href={m.href} key={m.title} className="rounded-3xl bg-white p-7 text-slate-900 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><m.icon className="mb-5" /><h3 className="text-xl font-black">{m.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{m.text}</p></Link>)}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-4xl font-black tracking-tight">Почему покупатели доверяют VBS parts</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Площадка создана для удобной реализации деталей, которые ещё можно использовать. Это помогает покупателям экономить, продавцам — быстрее находить клиентов, а также снижает количество отходов за счёт повторного применения запчастей.</p>
            <Link href="/about" className="mt-6 inline-flex rounded-2xl bg-slate-900 px-6 py-3 font-bold text-white">Подробнее о компании</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[['Проверенные объявления', 'Товары имеют описание, фото, состояние и данные продавца.'], ['Экономия бюджета', 'Б/у запчасти часто дешевле новых аналогов.'], ['Экологичный подход', 'Детали получают повторное применение вместо быстрой утилизации.'], ['Удобный заказ', 'Корзина и демо-оплата показывают полный сценарий покупки.']].map(([title, text]) => <div key={title} className="rounded-3xl border bg-white p-6 shadow-sm"><CheckCircle2 className="mb-4 text-emerald-600" /><h3 className="text-lg font-black">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>)}
          </div>
        </div>
      </section>

    </main>
  );
}

import Link from 'next/link';
import { Instagram, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <h3 className="text-2xl font-black text-slate-900">VBS parts</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Веб-приложение для реализации запчастей вторичного использования. Сервис помогает удобно искать, продавать и покупать б/у автозапчасти.
          </p>
        </div>

        <div>
          <h4 className="font-black text-slate-900">Разделы сайта</h4>
          <div className="mt-3 grid gap-2 text-sm text-slate-600">
            <Link href="/catalog" className="hover:text-emerald-700">Каталог</Link>
            <Link href="/delivery" className="hover:text-emerald-700">Доставка</Link>
            <Link href="/reviews" className="hover:text-emerald-700">Отзывы</Link>
            <Link href="/about" className="hover:text-emerald-700">О компании</Link>
            <Link href="/cart" className="hover:text-emerald-700">Корзина</Link>
          </div>
        </div>

        <div>
          <h4 className="font-black text-slate-900">Контакты</h4>
          <div className="mt-3 grid gap-2 text-sm leading-6 text-slate-600">
            <div className="flex items-center gap-2"><Phone size={16} /> +375 (29) XXX-XX-XX</div>
            <div className="flex items-center gap-2"><Mail size={16} /> support@vbsparts.by</div>
            <div className="flex items-center gap-2"><MapPin size={16} /> Гродно, Беларусь</div>
          </div>
        </div>

        <div>
          <h4 className="font-black text-slate-900">Присоединяйтесь</h4>
          <div className="mt-3 flex gap-3">
            <span className="rounded-xl bg-slate-100 p-3 text-slate-700"><Instagram size={20} /></span>
            <span className="rounded-xl bg-slate-100 p-3 text-slate-700"><MessageCircle size={20} /></span>
            <span className="rounded-xl bg-slate-100 p-3 text-slate-700"><TelegramIcon /></span>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">Instagram · Viber · Telegram</p>
          <p className="mt-3 text-xs leading-5 text-slate-400">Дипломный учебный проект. Реальная оплата не подключена.</p>
        </div>
      </div>
    </footer>
  );
}

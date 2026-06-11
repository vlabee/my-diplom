'use client';
import Link from 'next/link';
import { Car, LogOut, ShoppingCart, User } from 'lucide-react';
import { getUser, logout } from '@/lib/api';
import { useEffect, useState } from 'react';

export function Header() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => setUser(getUser()), []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white"><Car /></div>
          <div>
            <div className="text-xl font-black tracking-tight">VBS parts</div>
            <div className="text-xs text-slate-500">б/у автозапчасти</div>
          </div>
        </Link>
        <nav className="hidden gap-6 text-sm font-semibold text-slate-700 md:flex">
          <Link href="/catalog" className="hover:text-emerald-600">Каталог</Link>
          <Link href="/delivery" className="hover:text-emerald-600">Доставка</Link>
          <Link href="/reviews" className="hover:text-emerald-600">Отзывы</Link>
          <Link href="/about" className="hover:text-emerald-600">О компании</Link>
          <Link href="/seller" className="hover:text-emerald-600">Продавцу</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/cart" className="rounded-xl border border-slate-200 p-2.5 hover:bg-slate-50" title="Корзина"><ShoppingCart size={18} /></Link>
          {user ? (
            <>
              <Link href="/profile" className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold md:flex"><User size={16} />{user.fullName}</Link>
              <button onClick={logout} className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50"><LogOut size={17} /></button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold">Войти</Link>
              <Link href="/register" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Регистрация</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

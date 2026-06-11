import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('123456', 10);

  const seller = await prisma.user.upsert({
    where: { email: 'seller@test.com' },
    update: { fullName: 'VBS parts seller', phone: '+375290000000', role: UserRole.SELLER },
    create: { fullName: 'VBS parts seller', email: 'seller@test.com', phone: '+375290000000', passwordHash, role: UserRole.SELLER },
  });

  const buyer = await prisma.user.upsert({
    where: { email: 'buyer@test.com' },
    update: { fullName: 'Тестовый покупатель', phone: '+375291111111', role: UserRole.BUYER },
    create: { fullName: 'Тестовый покупатель', email: 'buyer@test.com', phone: '+375291111111', passwordHash, role: UserRole.BUYER },
  });

  const buyer2 = await prisma.user.upsert({
    where: { email: 'client@test.com' },
    update: { fullName: 'Мария Сидорова', phone: '+375292222222', role: UserRole.BUYER },
    create: { fullName: 'Мария Сидорова', email: 'client@test.com', phone: '+375292222222', passwordHash, role: UserRole.BUYER },
  });

  const categoryNames = ['Двигатель', 'Кузов', 'Оптика', 'Подвеска', 'Трансмиссия', 'Электрика', 'Салон', 'Колёса', 'Шины', 'Тормозная система'];
  for (const name of categoryNames) await prisma.category.upsert({ where: { name }, update: {}, create: { name } });
  const categories = Object.fromEntries((await prisma.category.findMany()).map(c => [c.name, c]));

  const sampleParts = [
        ['Фара передняя левая Volkswagen Golf 7', 'Оригинальная передняя левая фара Volkswagen Golf 7. Крепления целые, стекло без трещин, состояние хорошее.', 'Volkswagen', 'Golf VII', 2013, 2020, 'Б/у, хорошее состояние', 'Гродно', 260, 'Оптика', 'https://ireland.apollo.olxcdn.com/v1/files/81lx7aa0rbjk3-UA/image;s=2560x1920'],
    ['Дверь передняя правая Audi A4 B8', 'Передняя правая дверь Audi A4 B8 без коррозии. Есть небольшие следы эксплуатации, подходит под восстановление или замену.', 'Audi', 'A4 B8', 2008, 2015, 'Б/у, без коррозии', 'Минск', 410, 'Кузов', 'https://stopmotors.by/_next/image?url=https%3A%2F%2Fstopmotors.by%2Fupload%2Fiblock%2F7d8%2F70ior2q6hlwikfki66uqezob5l0d8ef7%2F160053_1.jpg&w=1920&q=75'],
    ['Блок управления двигателем BMW 3 F30', 'Электронный блок управления двигателем BMW 3 Series F30. Проверен на работоспособность, предоставляется гарантия 14 дней.', 'BMW', '3 Series F30', 2012, 2018, 'Проверено, гарантия 14 дней', 'Брест', 520, 'Электрика', 'https://media.motorland.by/part1/11124554/1_wm_viki.jpg'],
    ['КПП механическая Ford Focus 3', 'Механическая коробка передач Ford Focus III, снята с рабочего автомобиля. Перед продажей проведена визуальная проверка.', 'Ford', 'Focus III', 2011, 2018, 'Б/у, рабочее состояние', 'Гомель', 690, 'Трансмиссия', 'https://stopmotors.by/_next/image?url=https%3A%2F%2Fstopmotors.by%2Fupload%2Fiblock%2Fb56%2Fkcjidbu7tzt6gbus29tty3xw5diyahs3%2F164193.01_2.jpg&w=1920&q=75'],
    ['Сиденье водительское Skoda Octavia A7', 'Водительское тканевое сиденье Skoda Octavia A7. Без разрывов, с регулировкой по высоте, состояние салона сохранено.', 'Skoda', 'Octavia A7', 2013, 2020, 'Б/у, салон сохранён', 'Витебск', 180, 'Салон', 'https://a.allegroimg.com/s260/11169e/34e852eb47a2b2172337a0d7d6b4/FOTELE-PRAWY-PRZOD-PASAZERA-Skoda-Octavia-III-2012'],
    ['Амортизатор задний Toyota Avensis', 'Задний амортизатор Toyota Avensis. Ресурс сохранён, деталь проверена перед размещением в каталоге.', 'Toyota', 'Avensis', 2009, 2018, 'Б/у, проверено', 'Могилёв', 95, 'Подвеска', 'https://cdn.izap24.ru/images/prodacts/sourse/408438/408438980_amortizator-zadniy-lr-toyota-avensis-t250-20032006-4853009e70.jpg'],
    ['Комплект зимних шин R16 Michelin', 'Комплект из 4 зимних шин Michelin R16. Остаток протектора около 6 мм, подходит для сезонной эксплуатации.', 'Michelin', 'R16', 2018, 2026, 'Б/у, комплект', 'Минск', 430, 'Шины', 'https://avatars.mds.yandex.net/get-mpic/12219175/2a00000194442daf30eead84ed3f4b0c49eb/orig'],
    ['Суппорт тормозной Renault Megane', 'Передний тормозной суппорт Renault Megane III. Очищен, обслужен и готов к установке.', 'Renault', 'Megane III', 2008, 2016, 'Б/у, обслужен', 'Гродно', 145, 'Тормозная система', 'https://i0775.ru/i/2108/673/67317112-3d26fe437db5a6e39588509f2ef0f1d5.jpg'],
  ];

  for (const item of sampleParts) {
    const [title, description, brand, model, yearFrom, yearTo, condition, city, price, categoryName, imageUrl] = item as any[];
    const exists = await prisma.part.findFirst({ where: { title } });
    let part;
    if (exists) {
      part = await prisma.part.update({
        where: { id: exists.id },
        data: { sellerId: seller.id, categoryId: categories[categoryName].id, description, brand, model, yearFrom, yearTo, condition, city, price, status: 'ACTIVE' },
      });
      await prisma.partImage.deleteMany({ where: { partId: part.id } });
    } else {
      part = await prisma.part.create({ data: { sellerId: seller.id, categoryId: categories[categoryName].id, title, description, brand, model, yearFrom, yearTo, condition, city, price, status: 'ACTIVE' } });
    }
    await prisma.partImage.create({ data: { partId: part.id, imageUrl, isMain: true } });
  }

  const reviewData = [
    { authorId: buyer.id, rating: 5, comment: 'Заказывал фару для Volkswagen Golf. Товар быстро добавился в корзину, оформление заказа понятное, продавец оперативно связался.' },
    { authorId: buyer2.id, rating: 5, comment: 'Понравилось, что можно искать запчасти по категории, марке и городу. Для учебного проекта сайт выглядит удобно и понятно.' },
    { authorId: buyer.id, rating: 4, comment: 'Покупал тормозной суппорт. Хотелось бы больше фотографий у некоторых товаров, но сам процесс заказа реализован удобно.' },
  ];

  for (const review of reviewData) {
    const exists = await prisma.review.findFirst({ where: { authorId: review.authorId, comment: review.comment } });
    if (!exists) await prisma.review.create({ data: review });
  }
}

main().then(async () => prisma.$disconnect()).catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });

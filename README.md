<h1>Об авторе</h1>

<table>
  <tr>
    <td width="250"><b>ФИО</b></td>
    <td>Белый Владимир Сергеевич</td>
  </tr>
  <tr>
    <td><b>Логин</b></td>
    <td>belyj_vs_22</td>
  </tr>
  <tr>
    <td><b>Курс</b></td>
    <td>4 курс</td>
  </tr>
  <tr>
    <td><b>Специальность</b></td>
    <td>Управление информационными ресурсами</td>
  </tr>
  <tr>
    <td><b>Вид проекта</b></td>
    <td>Дипломная работа</td>
  </tr>
</table>

<hr>

Запуск проекта VBS-parts
## 1. Открыть Docker Desktop
## 2. Открыть проект в VS Code
## 3. Запустить базу данных
В главной папке проекта выполнить:
В терминале 
docker compose down -v
docker compose up -d
Затем поверить:
docker ps
Должно выглядеть как-то так:
0.0.0.0:5433->5432/tcp
## 4. Запустить backend
В этом же терминале:
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run start:dev
Backend должен запуститься на:
http://localhost:3001
Этот терминал не закрывайте.
## 5. Запустить frontend
Открыть новый терминал:
cd frontend
npm install
npm run dev
Frontend будет доступен по адресу:
http://localhost:3000
## Тестовые пользователи
Продавец:
email: seller@test.com
password: 123456
Покупатель:
email: buyer@test.com
password: 123456

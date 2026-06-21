<h1>Веб-приложение для реализации запчастей вторичного использования "VBS parts"</h1>
<hr>
<h1>Web application for the sale of recycled spare parts "VBS parts"</h1>
<hr>

Проектирование и разработка веб-приложения для реализации запчастей вторичного использования. Система поможет в продаже и покупке автозапчастей вторичного использования.
<hr>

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

<h1>Требования / Prerequisites</h1>
<hr>

<table>
  <thead>
    <tr>
      <th>Что нужно</th>
      <th>Версия</th>
      <th>Как установить</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Node.js</strong></td>
      <td>20.x или 22.x (LTS)</td>
      <td><a href="https://nodejs.org/" target="_blank">nodejs.org</a></td>
    </tr>
    <tr>
      <td><strong>npm</strong></td>
      <td>10+</td>
      <td>Устанавливается вместе с Node.js</td>
    </tr>
    <tr>
      <td><strong>Docker + Docker Desktop</strong></td>
      <td>Latest</td>
      <td><a href="https://www.docker.com/products/docker-desktop/" target="_blank">docker.com</a></td>
    </tr>
    <tr>
      <td><strong>Git</strong></td>
      <td>—</td>
      <td>Устанавливается вместе с VS Code или отдельно</td>
    </tr>
    <tr>
      <td><strong>VS Code</strong> (рекомендуется)</td>
      <td>—</td>
      <td><a href="https://code.visualstudio.com/" target="_blank">code.visualstudio.com</a></td>
    </tr>
  </tbody>
</table>
<h3>Рекомендуемые расширения VS Code</h3>

<hr>

<table>
  <thead>
    <tr>
      <th>Расширение</th>
      <th>Описание</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>ESLint</strong></td>
      <td>Проверка и исправление кода</td>
    </tr>
    <tr>
      <td><strong>Prettier</strong></td>
      <td>Автоматическое форматирование кода</td>
    </tr>
    <tr>
      <td><strong>Prisma</strong></td>
      <td>Подсветка синтаксиса и автодополнение для schema.prisma</td>
    </tr>
    <tr>
      <td><strong>Tailwind CSS IntelliSense</strong></td>
      <td>Автодополнение и подсветка классов Tailwind</td>
    </tr>
    <tr>
      <td><strong>Docker</strong></td>
      <td>Работа с Docker и docker-compose файлами</td>
    </tr>
  </tbody>
</table>
<hr>

<h1>Запуск проекта / Project Setup</h1>
<ol>
  <li><strong>Откройте Docker Desktop</strong></li>
  <li><strong>Откройте проект в VS Code</strong></li>
  <li>
    <strong>Запустите базу данных</strong><br>
    В главной папке проекта выполните в терминале:
    <pre><code>docker compose down -v
docker compose up -d</code></pre>
    
    Проверьте, что контейнер запущен:
    <pre><code>docker ps</code></pre>
    <p>Должно быть примерно так: <code>0.0.0.0:5433->5432/tcp</code></p>
  </li>
  
  <li>
    <strong>Запустите Backend</strong><br>
    В этом же терминале выполните:
    <pre><code>cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run start:dev</code></pre>
    <p>Backend будет доступен по адресу: <a href="http://localhost:3001" target="_blank">http://localhost:3001</a></p>
    <small>Этот терминал не закрывайте.</small>
  </li>
  
  <li>
    <strong>Запустите Frontend</strong><br>
    Откройте <strong>новый терминал</strong> и выполните:
    <pre><code>cd frontend
npm install
npm run dev</code></pre>
    <p>Frontend будет доступен по адресу: <a href="http://localhost:3000" target="_blank">http://localhost:3000</a></p>
  </li>
</ol>

<h3>Тестовые пользователи</h3>

<table>
  <thead>
    <tr>
      <th>Роль</th>
      <th>Email</th>
      <th>Пароль</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Продавец</strong></td>
      <td>seller@test.com</td>
      <td>123456</td>
    </tr>
    <tr>
      <td><strong>Покупатель</strong></td>
      <td>buyer@test.com</td>
      <td>123456</td>
    </tr>
  </tbody>
</table>

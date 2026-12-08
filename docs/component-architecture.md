# Компонентна архітектура BORYSLAVO

> **Актуалізація.** Дерево компонентів нижче відповідає етапу Л3.1. Актуальна структура (нові сторінки
> `DishDetailsPage`, `ContactsPage`, `ProfilePage`, спільні `DishCartControls`, `ErrorBoundary`, `DemoBanner`) —
> у [`architecture.md`](architecture.md).

## Ієрархія відображення (актуальна після Л3.1)

```text
App
└── Routes
    └── AppLayout
        ├── SkipLink
        ├── SiteHeader
        │   ├── Link (логотип pig.jpg)
        │   ├── MainNav (NavLink)
        │   └── UserMenu
        ├── main
        │   └── MenuSelectionProvider
        │       └── OrdersProvider
        │           └── Outlet
        │               ├── HomePage
        │               │   ├── HeroSection
        │               │   │   ├── (фото страви)
        │               │   │   └── (адреса + телефон)
        │               │   ├── Section (Про заклад)
        │               │   └── MenuFacts (Цікаві факти)
        │               ├── MenuPage
        │               │   ├── (блок .menu-block — заголовок + фільтри)
        │               │   ├── MenuFilters
        │               │   └── DishGrid
        │               │       └── DishCard
        │               │           ├── Link (деталі)
        │               │           ├── AvailabilityBadge
        │               │           ├── AppButton (Показати опис)
        │               │           ├── AppButton (Вибрати)
        │               │           └── Link (Перейти до замовлення)
        │               ├── DishDetailsPage
        │               │   ├── PageHeading
        │               │   ├── AvailabilityBadge
        │               │   ├── AppButton (Вибрати й підготувати)
        │               │   └── Link (До меню)
        │               ├── LoginPage
        │               │   ├── PageHeading
        │               │   ├── FormField[]
        │               │   └── AppButton (Увійти)
        │               ├── RegisterPage
        │               │   ├── PageHeading
        │               │   ├── FormField[]
        │               │   └── AppButton (Зареєструватися)
        │               ├── OrdersPage
        │               │   ├── (шапка .orders-page__header)
        │               │   ├── Link (Список)
        │               │   ├── Link (+ Нове замовлення)
        │               │   └── OrderCard[] (article)
        │               │       ├── (фото страви)
        │               │       ├── order-card__main
        │               │       ├── order-card__quantity
        │               │       └── order-card__footer
        │               ├── OrderCreatePage
        │               │   └── OrderPage (key = new-{dishId})
        │               │       ├── PageHeading
        │               │       ├── AppButton (Скасувати)
        │               │       ├── OrderForm
        │               │       │   ├── fieldset (orderType)
        │               │       │   ├── FormField (quantity)
        │               │       │   ├── FormField (comment)
        │               │       │   └── AppButton
        │               │       └── OrderSummary
        │               ├── OrderDetailsPage (заплановано)
        │               ├── OrderEditPage
        │               │   └── OrderPage (key = edit-{orderId})
        │               │       ├── (те саме, що OrderCreatePage)
        │               │       └── AppButton (Скасувати замовлення)
        │               └── NotFoundPage
        └── Footer
```

## Ролі компонентів

| Група | Компоненти | Відповідальність |
|---|---|---|
| `layout` | `AppLayout`, `SiteHeader`, `Footer`, `OrdersLayout` | Загальна оболонка застосунку |
| `navigation` | `MainNav` | Список навігаційних посилань (`NavLink`) |
| `auth` | `UserMenu`, `ProtectedRoute` | Авторизація, захист маршрутів |
| `home` | `HeroSection` | Hero-блок із контактами |
| `dishes` | `DishCard`, `DishGrid`, `AvailabilityBadge`, `MenuSummary`, `MenuFacts`, `MenuFilters` | Предметне подання страв і фільтри |
| `orders` | `OrderForm`, `OrderSummary` | Чернетка замовлення |
| `ui` | `Section`, `EmptyState`, `AppButton`, `FormField`, `PageHeading`, `Modal` | Універсальні елементи |

## Контракти ключових компонентів

| Компонент | Вхідні властивості | Домовленість |
|---|---|---|
| `AppLayout` | — | Спільна оболонка, `<Outlet />`, містить `OrdersProvider` і `MenuSelectionProvider` |
| `SiteHeader` | `title`, `links` | Логотип + `MainNav` + `UserMenu` |
| `Footer` | — | Статичний, 2 колонки: контакти+графік, карта |
| `MainNav` | `links` | Масив `{ to, label, end }`, `NavLink` |
| `UserMenu` | — | Читає `useAuth`, показує dropdown |
| `ProtectedRoute` | `children` | Перекидає на `/login`, якщо `user === null` |
| `OrdersLayout` | — | `<Outlet />` для підмаршрутів `/orders` |
| `PageHeading` | `title` | Рендерить `<h1>`, синхронізує `document.title` |
| `Section` | `id`, `title`, `children` | `id` унікальний у документі |
| `HeroSection` | — | Фото + адреса + телефон (з `localStorage` не працює) |
| `MenuSummary` | `total` | Число страв |
| `MenuFilters` | `query`, `availableOnly`, callbacks | Керовані поля через URL |
| `DishGrid` | `items`, `selectedId`, `onSelect`, `emptyTitle` | Масив страв |
| `DishCard` | `dish`, `selected`, `onSelect` | Коректний запис моделі; `selected` — boolean |
| `AvailabilityBadge` | `available` | Логічне значення |
| `MenuFacts` | `items` | Масив рядків `заголовок: тіло` |
| `OrderForm` | `idPrefix`, `dishName`, `draft`, `onChange`, `onReset`, `onSubmit`, `submitLabel` | Керована форма з полем `orderType` |
| `OrderSummary` | `dishName`, `draft` | Лише читання поточного стану |
| `FormField` | `id`, `label`, `hint`, `error`, `children` | Вкладене поле має відповідний `id` |
| `AppButton` | `children`, `type`, `variant`, `disabled`, `onClick`, ARIA | `variant`: `primary`, `secondary`, `danger` |

## Провайдери (Context API)

| Провайдер | Область | Що зберігає | localStorage ключ |
|---|---|---|---|
| `AuthProvider` | Весь застосунок (у `main.jsx`) | `user`, `ready` | `boryslavo.users`, `boryslavo.currentUser` |
| `MenuSelectionProvider` | `main` в `AppLayout` | `selectedId`, `selectedDish` | — |
| `OrdersProvider` | `main` в `AppLayout` | `orders`, `notice` | `boryslavo.orders` |

**Порядок вкладеності:**
```text
AuthProvider (main.jsx)
└── App
    └── AppLayout
        └── MenuSelectionProvider
            └── OrdersProvider
                └── Outlet
```

`AuthProvider` — найвище, бо `/login` і `/register` поза `/orders`, а `ProtectedRoute` читає `user`.

`MenuSelectionProvider` і `OrdersProvider` — в `AppLayout`, щоб переживати переходи між сторінками.

## Сервісні хуки

| Хук | Призначення | Джерело даних |
|---|---|---|
| `useAuth` | Доступ до авторизації | `AuthContext` |
| `useMenuSelection` | Доступ до вибору страви | `MenuSelectionContext` |
| `useMenuFilters` | Фільтри меню | `useSearchParams` (URL) |
| `useOrders` | Доступ до колекції замовлень | `OrdersContext` |

---

## Повторне використання

| Компонент | Де використовується |
|---|---|
| `Section` | HomePage (Про заклад) |
| `AvailabilityBadge` | DishCard, DishDetailsPage, OrderPage |
| `FormField` | LoginPage, RegisterPage, OrderForm |
| `AppButton` | DishCard, MenuFilters, OrderForm, OrderPage, OrdersPage, LoginPage, RegisterPage, DishDetailsPage |
| `DishCard` | DishGrid (для кожної з 27 страв) |
| `EmptyState` | DishGrid, OrdersPage, OrderCreatePage |
| `PageHeading` | Усі сторінки (HomePage, MenuPage, DishDetailsPage, LoginPage, RegisterPage, OrdersPage, OrderCreatePage, OrderEditPage, NotFoundPage) |
| `Footer` | Один для всіх сторінок через AppLayout |
| `NotFoundPage` | Маршрут `*`, DishDetailsPage, OrderEditPage, OrderCreatePage |

## Принципи

- Компоненти поділу за роллю: `layout` / `navigation` / `auth` / `home` / `dishes` / `orders` / `ui`.
- Дані страв живуть у `src/data/menu.js`, не в компонентах.
- Замовлення і користувачі живуть у `localStorage` через провайдери.
- `DishCard` не знає, звідки приходять дані — отримує `dish` через props.
- `AppLayout` не знає про конкретні сторінки — отримує вміст через `<Outlet />`.
- Дочірні компоненти повідомляють батька через callback-функції, а не змінюють props.
- Захищені маршрути обгорнуті в `ProtectedRoute`.
- Фільтри читаються з URL, не з `useState`.

---

## Що було в Л1.1

Застосунок складався з трьох компонентів в одній папці `src/components/`:

```text
src/components/
├── DishCard.jsx
├── DishList.jsx
└── SiteHeader.jsx
```

- `HomePage.jsx` поєднувала заголовок, навігацію та список.
- Уся навігація вбудована в `SiteHeader`.
- Правило показу доступності записано в `DishCard`.
- Спільної оболонки немає.

---

## Реалізовано в Л1.2 — Компонентна архітектура

### 1. Групування компонентів за ролями

Компоненти розділено на 5 груп:

```text
src/components/
├── layout/
│   ├── AppLayout.jsx
│   ├── SiteHeader.jsx
│   └── Footer.jsx
├── navigation/
│   └── MainNav.jsx
├── dishes/
│   ├── DishCard.jsx
│   ├── DishList.jsx
│   ├── DishGrid.jsx
│   ├── AvailabilityBadge.jsx
│   ├── MenuSummary.jsx
│   └── MenuFacts.jsx
├── orders/
│   └── OrderFormPreview.jsx
└── ui/
    ├── Section.jsx
    ├── EmptyState.jsx
    ├── AppButton.jsx
    └── FormField.jsx
```

Було 3 компоненти в одній папці → стало 14 компонентів у 5 групах.

### 2. Виділено спільну оболонку `AppLayout`

```jsx
export default function AppLayout({ title, links, children }) {
  return (
    <>
      <SiteHeader title={title} links={links} />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
```

Оболонка не знає, яка сторінка всередині — це дає змогу додавати нові сторінки без дублювання розмітки.

### 3. Створено спільні UI-компоненти

- **`Section`** — секція з `id`, заголовком і вмістом. Використано тричі.
- **`EmptyState`** — повідомлення про відсутність даних.
- **`AppButton`** — кнопка з варіантами `primary` і `secondary`.
- **`FormField`** — обгортка поля з підписом, підказкою, вкладеним полем.

### 4. Виділено навігаційний компонент `MainNav`

Приймає масив `links` і рендерить `<ul>` з `<a>`:

```jsx
export default function MainNav({ links }) {
  return (
    <nav aria-label="Основна навігація">
      <ul className="nav-list">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

### 5. Розділено предметні компоненти страв

- **`DishCard`** — картка однієї страви. Отримує `dish` через props.
- **`AvailabilityBadge`** — спільне правило показу статусу.
- **`DishGrid`** — сітка карток, згрупована за категоріями.
- **`DishList`** — простий список без групування.
- **`MenuSummary`** — короткий підсумок із кількістю страв.
- **`MenuFacts`** — список фактів у вигляді карток із номерами.

### 6. Створено макет форми замовлення `OrderFormPreview`

Макет для перевірки структури полів — без стану, з `defaultValue`:

```jsx
<form aria-label="Макет замовлення страви" onSubmit={(e) => e.preventDefault()}>
  <p>Це макет для перевірки структури полів. Дані не зберігаються.</p>
  <FormField id={nameId} label="Страва">
    <input id={nameId} value={dishName} readOnly />
  </FormField>
  <FormField id={commentId} label="Коментар" hint="Побажання щодо подачі.">
    <textarea id={commentId} rows={3} defaultValue="" />
  </FormField>
  <div className="form-actions">
    <AppButton type="reset" variant="secondary">Очистити текст</AppButton>
    <AppButton disabled>Надсилання буде доступне пізніше</AppButton>
  </div>
</form>
```

### 7. Сторінка як місце поєднання даних і компонентів

`HomePage` не містить розмітки карток. Вона лише поєднує дані з компонентами:

```jsx
export default function HomePage() {
  return (
    <>
      <Section id="about" title="Про заклад">...</Section>
      <Section id="menu" title="Меню">
        <MenuSummary total={menu.length} />
        <DishGrid items={menu} />
      </Section>
      <Section id="facts" title="Цікаві факти">
        <MenuFacts items={facts} />
      </Section>
    </>
  );
}
```

### 8. Наповнено дані

- `src/data/menu.js` — 27 страв у трьох категоріях (Ресторан, Снеки, Напої).
- 27 фотографій у `public/images/restoran/`, `public/images/snack/`, `public/images/water/`.
- Логотип `src/assets/pig.jpg`, favicon `public/favicon.png`.

### 9. Git-коміти Л1.2

Гілка `lab-1-2-components`:

```text
Refactor component architecture and add reusable components
Add restaurant, snack and drink images
Add favicon, site logo and cart icon
Redesign facts section and footer
Center section headings and stretch facts grid
```

### 10. Що НЕ робилося в Л1.2

- Стан, кошик, модалки, `useState` — у Л2.1.
- React Router — у Л2.2.
- Валідація форм — у Л3.1.
- Сервісний рівень — у Л3.2.

---

## Реалізовано в Л2.1 — Стан і взаємодія

### Локальний стан

- `detailsOpen` у `DishCard` — розгортання опису страви.
- Керована кнопка «Показати опис» / «Згорнути опис».
- Атрибути `aria-expanded` і `aria-controls`.

```jsx
const [detailsOpen, setDetailsOpen] = useState(false);

<AppButton
  variant="secondary"
  aria-expanded={detailsOpen}
  aria-controls={descriptionId}
  onClick={() => setDetailsOpen((prev) => !prev)}
>
  {detailsOpen ? 'Згорнути опис' : 'Показати опис'}
</AppButton>
```

### Керовані фільтри каталогу

- Поле «Пошук за назвою» — кероване через `value` і `onChange`.
- Прапорець «Лише доступні сьогодні» — керований через `checked`.
- Кнопка «Скинути фільтри».
- Два різні порожні стани.

### Власний хук `useMenuFilters` (Л2.1)

```jsx
export default function useMenuFilters(items) {
  const [query, setQuery] = useState('');
  const [availableOnly, setAvailableOnly] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleItems = items.filter((item) => {
    const matchesQuery = item.name.toLowerCase().includes(normalizedQuery);
    const matchesAvailable = !availableOnly || item.available;
    return matchesQuery && matchesAvailable;
  });

  function resetFilters() {
    setQuery('');
    setAvailableOnly(false);
  }

  return {
    query, setQuery,
    availableOnly, setAvailableOnly,
    visibleItems, resetFilters,
  };
}
```

### Спільний вибір страви через Context API

- `MenuSelectionContext` — об'єкт контексту.
- `MenuSelectionProvider` — єдиний власник `selectedId` і `selectedDish`.
- `useMenuSelection` — хук доступу.

```jsx
export default function MenuSelectionProvider({ items, children }) {
  const [selectedId, setSelectedId] = useState(null);
  const selectedDish = items.find((dish) => dish.id === selectedId) ?? null;

  function selectDish(id) {
    if (items.some((dish) => dish.id === id)) {
      setSelectedId(id);
    }
  }

  function clearSelection() {
    setSelectedId(null);
  }

  return (
    <MenuSelectionContext.Provider
      value={{ selectedId, selectedDish, selectDish, clearSelection }}
    >
      {children}
    </MenuSelectionContext.Provider>
  );
}
```

### Керована форма замовлення

- `OrderFormPreview` перейменовано на `OrderForm`.
- Поля: «Кількість порцій», «Коментар», «Потрібна допомога офіціанта».
- Усі поля керовані через `value`/`checked` і `onChange`.
- Підсумок `OrderSummary` оновлюється в реальному часі.

### Розширення `AppButton`

Додано `onClick` і ARIA-атрибути (`aria-pressed`, `aria-expanded`, `aria-controls`).

### Git-коміт Л2.1

Гілка `lab-2-1-state`:

```text
Add selection, filters and controlled order draft
```

### Що НЕ робилося в Л2.1

- React Router — у Л2.2.
- `localStorage` — у Л3.2.
- Валідація — у Л3.1.
- Авторизація — у Л3.1.

---

## Реалізовано в Л2.2 — Маршрутизація

### Підключення React Router

- Встановлено пакет `react-router` (v7).
- `<BrowserRouter>` підключено в `main.jsx` — один на весь застосунок.
- Один `<Routes>` у `App.jsx` описує дерево маршрутів.

### Карта маршрутів

| Адреса | Компонент |
|---|---|
| `/` | `HomePage` |
| `/menu` | `MenuPage` |
| `/menu/:dishId` | `DishDetailsPage` |
| `/login` | `LoginPage` |
| `/register` | `RegisterPage` |
| `/orders` | `OrdersPage` |
| `/orders/new?dishId=...` | `OrderCreatePage` |
| `/orders/:orderId/edit` | `OrderEditPage` |
| `*` | `NotFoundPage` |

### Спільне компонування через Outlet

- `AppLayout` оновлено: замість `children` тепер `<Outlet />`.
- `MenuSelectionProvider` перенесено з `App` в `AppLayout`.
- Хедер і футер поза провайдером.
- Один `<main>` на весь застосунок.

### Навігація через Link і NavLink

- `MainNav` — на `NavLink` з активним станом (`aria-current`).
- `SiteHeader` — логотип веде на `/` через `Link`.
- `DishCard` — назва страви веде на `/menu/:dishId`.

### Фільтри в URL

- `useMenuFilters` переписано: замість `useState` — `useSearchParams`.
- Адреса `/menu?q=піца&available=1` відтворює фільтри.
- `replace: true` для введення тексту.

```jsx
export default function useMenuFilters(items) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const availableOnly = searchParams.get('available') === '1';

  const normalizedQuery = query.trim().toLowerCase();
  const visibleItems = items.filter((item) => {
    const matchesQuery = item.name.toLowerCase().includes(normalizedQuery);
    const matchesAvailable = !availableOnly || item.available;
    return matchesQuery && matchesAvailable;
  });

  function setQuery(value) {
    const next = new URLSearchParams(searchParams);
    if (value === '') next.delete('q');
    else next.set('q', value);
    setSearchParams(next, { replace: true });
  }

  function setAvailableOnly(value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('available', '1');
    else next.delete('available');
    setSearchParams(next);
  }

  function resetFilters() {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    next.delete('available');
    setSearchParams(next);
  }

  return {
    query, setQuery,
    availableOnly, setAvailableOnly,
    visibleItems, resetFilters,
  };
}
```

### Параметри маршруту й навігація

- `useParams` — `DishDetailsPage`, `OrderEditPage`.
- `useNavigate` — програмні переходи після дій.
- `useSearchParams` — фільтри й параметри пошуку.

### Оброблення відсутності

- `NotFoundPage` — універсальний компонент з `title` і `message`.
- Використовується у трьох випадках:
  1. Невідомий маршрут (`/unknown`).
  2. Відсутня страва (`/menu/missing-id`).
  3. Відсутнє замовлення (`/orders/missing-id/edit`).

### Вкладена оболонка `/orders`

- `OrdersLayout` — приклад вкладеного маршруту.
- Відносні `to="."` і `to="new"` утворюють `/orders` і `/orders/new`.

### Git-коміт Л2.2

Гілка `lab-2-2-routing`:

```text
Add application routes and URL-based menu filters
```

### Що НЕ робилося в Л2.2

- Авторизація — у Л3.1.
- CRUD замовлень — у Л3.1.
- Сервісний рівень — у Л3.2.

---

## Реалізовано в Л3.1 — Авторизація та замовлення

### Авторизація

- `AuthContext` — об'єкт контексту.
- `AuthProvider` — власник `user`, `login`, `register`, `logout`.
- Дані користувачів у `localStorage` (ключ `boryslavo.users`).
- Сесія поточного користувача в `localStorage` (ключ `boryslavo.currentUser`).
- `useAuth` — хук доступу.

```jsx
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('boryslavo.currentUser');
    if (saved) setUser(JSON.parse(saved));
    setReady(true);
  }, []);

  function register({ name, surname, phone, email, password }) {
    const users = readUsers();
    if (users.some((u) => u.phone === phone)) {
      return { ok: false, errors: { phone: 'Цей номер уже зареєстровано.' } };
    }
    if (users.some((u) => u.email === email)) {
      return { ok: false, errors: { email: 'Ця пошта вже зареєстрована.' } };
    }
    const newUser = { id: `usr-${crypto.randomUUID()}`, ... };
    writeUsers([...users, newUser]);
    setUser(newUser);
    localStorage.setItem('boryslavo.currentUser', JSON.stringify(newUser));
    return { ok: true, user: newUser };
  }

  function login({ login, password }) {
    const users = readUsers();
    const found = users.find(
      (u) => (u.phone === login || u.email === login) && u.password === password,
    );
    if (!found) return { ok: false, message: 'Невірний логін або пароль.' };
    setUser(found);
    localStorage.setItem('boryslavo.currentUser', JSON.stringify(found));
    return { ok: true, user: found };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('boryslavo.currentUser');
  }

  return (
    <AuthContext.Provider value={{ user, ready, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
```

### Валідація авторизації

`src/domain/authValidation.js` містить дві функції:

**`validateRegister(input)`** перевіряє:
- `name` — 2–50 символів
- `surname` — до 50 символів (необов'язково)
- `phone` — формат `+380XXXXXXXXX` (13 символів)
- `email` — містить `@` і `.`, до 100 символів
- `password` — 6–50 символів
- `confirm` — збігається з `password`

**`validateLogin(input)`** перевіряє:
- `login` — телефон у форматі `+380XXXXXXXXX` або email
- `password` — не порожній

### Форма реєстрації `RegisterPage`

- Поля: ім'я, прізвище (необов'язково), телефон, email, пароль, підтвердження.
- **Автопідстановка `+380`** у полі телефону.
- Обмеження `maxLength={13}` — 9 цифр після `+380`.
- Показ помилок біля полів через `FormField error`.
- Стани `touched`, `attempted`, `operationError`.

### Форма входу `LoginPage`

- Поля: телефон або email, пароль.
- Валідація через `validateLogin`.

### Меню користувача `UserMenu`

- Іконка користувача у хедері (SVG).
- Dropdown з двома станами:
  - **Гість:** `/login` і `/register`.
  - **Авторизований:** ім'я, «Мої замовлення», «Вийти».
- Закриття по кліку поза меню, `Escape`, вибору пункту.
- `aria-expanded`, `aria-haspopup="menu"`.

### Захист маршрутів

```jsx
export default function ProtectedRoute({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <p role="status">Завантаження…</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
```

Обгортає `/orders/*` у `App.jsx`.

### Управління замовленнями

- `OrdersContext` — об'єкт контексту.
- `OrdersProvider` — власник колекції замовлень.
- `useOrders` — хук доступу.
- Методи: `createOrder`, `updateOrder`, `deleteOrder`, `getOrder`.
- Дані в `localStorage` (ключ `boryslavo.orders`).
- Початкові дані з `src/data/orders.js`.

```jsx
export default function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(readOrders);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    localStorage.setItem('boryslavo.orders', JSON.stringify(orders));
  }, [orders]);

  function createOrder(input) {
    const newOrder = { id: `ord-${crypto.randomUUID().slice(0, 8)}`, ...input };
    setOrders((prev) => [...prev, newOrder]);
    setNotice('Замовлення створено.');
    return { ok: true, order: newOrder };
  }

  function updateOrder(id, input) {
    const exists = orders.some((o) => o.id === id);
    if (!exists) return { ok: false, message: 'Замовлення не знайдено.' };
    const updated = { ...input, id };
    setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
    setNotice('Зміни збережено.');
    return { ok: true, order: updated };
  }

  function deleteOrder(id) {
    const exists = orders.some((o) => o.id === id);
    if (!exists) return { ok: false, message: 'Замовлення не знайдено.' };
    setOrders((prev) => prev.filter((o) => o.id !== id));
    setNotice('Замовлення скасовано.');
    return { ok: true };
  }

  function getOrder(id) {
    return orders.find((o) => o.id === id);
  }

  return (
    <OrdersContext.Provider value={{ orders, createOrder, updateOrder, deleteOrder, getOrder, notice }}>
      {children}
    </OrdersContext.Provider>
  );
}
```

### Оновлена форма замовлення

- Додано поле `orderType` — вибір «До столика / З собою».
- Група радіо-кнопок у `fieldset.order-type`.

### Сторінка редагування `OrderEditPage`

- Двоколонкова сітка: форма зліва, підсумок справа.
- Картка форми з рамкою (`.order-form-card`).
- Картка підсумку (`.order-summary-card`).
- Підсумок оновлюється в реальному часі.
- Кнопки: «Назад без змін» і «Скасувати замовлення» з підтвердженням.
- `window.confirm` із деталями замовлення при скасуванні.

### Сторінка списку замовлень `OrdersPage`

- Картки з фото страви 96×96.
- Бейджі: тип обслуговування, потреба в допомозі.
- Велика цифра кількості праворуч.
- Сума замовлення (`ціна × кількість`).
- Кнопка «Редагувати».
- Кнопки «Список замовлень» і «+ Нове замовлення» у шапці.

### Оформлення Л3.1

- Форми авторизації в рамці (`.auth-form`).
- Картки замовлень з фото 96×96, grid areas.
- Кремовий блок меню (`#fff8f3`).
- Оновлені картки фактів: заголовок помаранчевий, тіло темне.
- Hero-секція: чорний фон.
- Футер: чорний, 2 колонки.

### Git-коміт Л3.1

Гілка `lab-3-1-auth-and-orders`:

```text
Add authentication and orders management (Lab 3.1)
```

### Що НЕ робилося в Л3.1

- Сервісний рівень — у Л3.2.
- Тести — у Л4.1.

---

## Власники стану (актуальна карта після Л3.1)

| Значення | Власник | Тип | Скидання |
|---|---|---|---|
| `detailsOpen` | `DishCard` | Локальний стан однієї картки | При демонтуванні картки |
| `query`, `availableOnly` | URL через `useMenuFilters` | `useSearchParams` | Кнопка «Скинути фільтри» |
| `selectedId` | `MenuSelectionProvider` | Context API | Кнопка «Скасувати вибір» |
| `user` | `AuthProvider` | Context API + localStorage | Кнопка «Вийти» |
| `orders` | `OrdersProvider` | Context API + localStorage | Скидання localStorage |
| `draft` | `OrderPage` | Локальний стан | Кнопка «Очистити» або зміна страви |
| `document.title` | `PageHeading` | `useEffect` | Очищення ефекту |

## Похідні значення (без `useState`)

- `visibleItems` — обчислюється з `items` і фільтрів у `useMenuFilters`.
- `selectedDish` — у провайдері за `selectedId` через `items.find`.
- `title` — рядок для `PageHeading`.
- `orderTypeLabel` — у `OrdersPage` з `order.orderType`.
- `total` — сума `dish.price × order.quantity`.
- `isGuest` — у `UserMenu` через `!user`.

## Контракти подій

| Подія | Джерело | Власник | Що змінюється |
|---|---|---|---|
| `onSelect(id)` | `DishCard` | `MenuSelectionProvider` | `selectedId` |
| `onQueryChange(text)` | `MenuFilters` | URL | `q` |
| `onAvailableOnlyChange(flag)` | `MenuFilters` | URL | `available` |
| `onReset()` | `MenuFilters` | URL | `q`, `available` |
| `onChange(field, value)` | `OrderForm` | `OrderPage` | `draft[field]` |
| `onReset()` | `OrderForm` | `OrderPage` | `draft` → `createEmptyDraft()` |
| `onSubmit(event)` | `OrderForm` | `OrderPage` | Виклик `onSave(draft)` |
| `onSave(input)` | `OrderPage` | `OrderCreatePage` / `OrderEditPage` | `createOrder` / `updateOrder` |
| `onCancel()` | `OrderPage` | `OrderCreatePage` / `OrderEditPage` | `navigate('/orders')` |
| `onDelete()` | `OrderPage` | `OrderEditPage` | `deleteOrder(id)` |
| `login({ login, password })` | `LoginPage` | `AuthProvider` | `user` |
| `register({ ... })` | `RegisterPage` | `AuthProvider` | `user` |
| `logout()` | `UserMenu` | `AuthProvider` | `user` → `null` |

## Обґрунтування засобів керування станом

| Потреба | Засіб | Обґрунтування |
|---|---|---|
| Розгортання опису однієї картки | Локальний `useState` | Значення потрібне лише цьому екземпляру |
| Пошук і фільтр доступності | URL через `useSearchParams` | Відтворюється при перезавантаженні, працює «Назад» |
| Поля чернетки й підсумок | Підняття до `OrderPage` | Два сусідні компоненти бачать один об'єкт |
| Вибір між каталогом і замовленням | Обмежений Context API | Один ідентифікатор узгоджує далекі гілки |
| Авторизація | Context API + localStorage | Потрібен у хедері, `ProtectedRoute`, формах |
| Колекція замовлень | Context API + localStorage | Спільна для списку, деталей, редактора |
| Видимі записи й лічильники | Звичайні обчислення | Визначаються поточними даними й фільтрами |
| Заголовок вкладки | `useEffect` у `PageHeading` | Синхронізація із зовнішньою властивістю |

## Чому Context API, а не прокидання props

Після Л3.1 є **три** контексти, кожен зі своєю областю:

1. **AuthProvider** — у `main.jsx`, бо потрібен у хедері, `/login`, `/register`, `/orders/*`.
2. **MenuSelectionProvider** — у `AppLayout`, бо потрібен лише в робочій зоні (`/menu` і `/orders/new`).
3. **OrdersProvider** — у `AppLayout`, бо потрібен у `/orders`, `/orders/new`, `/orders/:id/edit`.

Прокидувати ці значення через `App` було б:
- складно (5+ рівнів вкладеності);
- крихко (зміна структури ламає ланцюжок);
- надмірно (хедер і футер не мають бачити вибір страви).

## Чому `PageHeading`, а не `useEffect` у кожній сторінці

Раніше `document.title` синхронізувався в `OrderPage` окремо. Після Л2.2 з'явилося 8 сторінок — дублювати `useEffect` у кожній було б надмірно. `PageHeading` інкапсулює логіку:

```jsx
export default function PageHeading({ title }) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);

  return <h1>{title}</h1>;
}
```

Тепер кожна сторінка рендерить `<PageHeading title="..." />` — і заголовок вкладки, і `<h1>` синхронізуються.

## Час існування чернетки замовлення

Чернетка `draft` живе в `OrderPage`. Скидається:

- **при зміні страви** — через `key={selectedId}` або `key={new-${dish.id}}` на `OrderPage`.
- **при редагуванні іншого замовлення** — через `key={edit-${order.id}}`.
- **при явному скиданні** — кнопка «Очистити поля».
- **при перезавантаженні** — стан скидається природним чином.

`key` стоїть саме на `OrderPage`, а не на `OrderForm`, бо `draft` живе у `OrderPage`.

## Збереження даних

| Що | Де | Ключ |
|---|---|---|
| Користувачі | `localStorage` | `boryslavo.users` |
| Поточна сесія | `localStorage` | `boryslavo.currentUser` |
| Замовлення | `localStorage` | `boryslavo.orders` |
| Початкові замовлення | `src/data/orders.js` | Якщо сховище порожнє |
| Довідник страв | `src/data/menu.js` | Імпорт напряму |

**Обмеження:** дані живуть лише в браузері. У Л3.2 заміниться на асинхронний сервіс.

---

## Що змінилося порівняно з Л1.2

- Додано `MenuFilters`, `OrderForm`, `OrderSummary`, `OrderPage`.
- `OrderFormPreview` перейменовано на `OrderForm` і зроблено керованим.
- `DishCard` отримав локальний стан `detailsOpen` і кнопку «Вибрати».
- `AppButton` розширено — додано `onClick` і ARIA-атрибути.
- Створено `MenuSelectionContext`, `MenuSelectionProvider`, `useMenuSelection`.
- Створено `useMenuFilters`.

## Що змінилося порівняно з Л2.1

- Додано `react-router` і `<BrowserRouter>`.
- `AppLayout` — замість `children` тепер `<Outlet />`.
- Створено 8 маршрутів.
- `MainNav` — на `NavLink` з активним станом.
- `useMenuFilters` — читає фільтри з URL.
- Створено `PageHeading` (синхронізація `document.title`).
- Створено `NotFoundPage` (3 випадки використання).
- Створено `OrdersLayout` — вкладена оболонка.
- Створено `DishDetailsPage`.
- Створено `MenuPage` (каталог окремо від головної).

## Що змінилося порівняно з Л2.2

- Створено `AuthContext`, `AuthProvider`, `useAuth`.
- Створено `LoginPage`, `RegisterPage`.
- Створено `UserMenu` — dropdown у хедері.
- Створено `ProtectedRoute`.
- Створено `authValidation.js` (дві функції).
- Створено `OrdersContext`, `OrdersProvider`, `useOrders`.
- Додано поле `orderType` у форму замовлення.
- `OrderEditPage` — двоколонкова сітка.
- `OrdersPage` — картки з фото, бейджами, сумою.
- Реальний CRUD замовлень через `localStorage`.

## Що НЕ робилося до Л3.1 включно

- Сервісний рівень (mock, API-адаптер) — у Л3.2.
- Асинхронність, стани завантаження — у Л3.2.
- Тести — у Л4.1.
- Оптимізація продуктивності — у Л4.1.
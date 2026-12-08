# Актуальна архітектура BORYSLAVO

Документ описує **фінальний стан** проєкту. Файли `project-plan.md` і `component-architecture.md`
зберігають історію лабораторних етапів (Л1.1–Л3.1) і містять примітку про актуалізацію.

## 1. Дерево провайдерів і маршрутів

```
BrowserRouter
└─ ErrorBoundary (клас): запасний екран замість білої сторінки при помилці рендеру
   └─ AuthProvider              ← сесія користувача (authService: Supabase або демо)
      └─ App → <Routes>
         └─ AppLayout
            ├─ ThemeProvider → FontSizeProvider        (тема, розмір шрифту; localStorage)
            ├─ SiteHeader (MainNav, UserMenu), DemoBanner
            └─ MenuSelectionProvider                    (кошик)
               └─ OrdersProvider key={user.id}          (замовлення поточного користувача)
                  └─ Suspense → <Outlet/>               (сторінки завантажуються ліниво)
```

Маршрути (`src/App.jsx`): `/`, `/menu`, `/menu/:dishId`, `/contacts`, `/login`, `/register`,
`/profile` (захищений), `/orders` → `OrdersLayout` (захищений) → `new`, `:orderId`, `:orderId/edit`, `*` (404).

`/orders/*` обгорнуто спочатку в `ProtectedRoute` (авторизація), потім у `OrdersGate`
(завантаження/помилка списку), тож гість одразу потрапляє на `/login`, а після входу повертається на
запитану сторінку (`state.from`, перевіряється `safeRedirectPath`).

## 2. Шари коду

| Шар | Папка | Правило |
|---|---|---|
| Сторінки | `pages/` | збирають компоненти й хуки, відповідають за маршрут |
| Компоненти | `components/` | презентація; стан — лише локальний (відкрито/закрито тощо) |
| Хуки | `hooks/` | доступ до контекстів, фільтри з URL, підтвердження видалення |
| Провайдери | `providers/`, `context/` | загальний стан (Context API) |
| Сервіси | `services/` | доступ до даних: `authService`, `orderService` обирають реалізацію за `VITE_DATA_SOURCE` |
| Домен | `domain/` | чисті функції без React: валідація, безпечний редирект (покриті тестами) |
| Дані | `data/` | довідник страв, контакти та графік |

### Вибір джерела даних

`services/dataSource.js` обчислює режим один раз (`supabase` | `mock` | `api`). Якщо Supabase не налаштовано —
вмикається демо-режим із попередженням у консолі та банером на сторінці. `authService` і `orderService`
мають однаковий контракт у всіх реалізаціях:

- `authService`: `getSession`, `onChange`, `register`, `login`, `logout`, `updateProfile`;
- `orderService`: `getAll`, `getById`, `create`, `update`, `delete`.

### Замовлення й користувач

`OrdersProvider` залежить від користувача: для гостя дані не завантажуються, а `AppLayout` передає
`key={user?.id}`, тому при вході/виході провайдер створюється заново — замовлення попереднього акаунта
не залишаються в стані. На рівні БД доступ обмежує RLS (`docs/supabase-schema.sql`), у демо-режимі —
поле `ownerId`.

## 3. Відповідність методичці (розділ 2 → код)

| Тема методички | Де реалізовано |
|---|---|
| JSX, компоненти, props, state | усі `components/`, `pages/` |
| Функціональні й класові компоненти | функціональні скрізь; клас — `components/ui/ErrorBoundary.jsx` |
| Хуки `useState`, `useEffect`, `useRef` | `OrderPage`, `UserMenu`, `ProfilePage`, `OrderCreatePage` |
| `useCallback`, `useMemo` | `AuthProvider`, `OrdersProvider`, `MenuSelectionProvider`, `useMenuFilters`, `useOrderFilters` |
| Власні хуки | `useAuth`, `useOrders`, `useMenuSelection`, `useTheme`, `useFontSize`, `useMenuFilters`, `useOrderFilters`, `useDeleteOrder` |
| Context API | 5 контекстів у `context/` + провайдери в `providers/` |
| Маршрутизація, параметри, захищені маршрути | `App.jsx`, `ProtectedRoute`, `useParams`, `useSearchParams` |
| Робота з API, асинхронність | `services/*`, `AbortController` у `OrdersProvider`, `apiOrderService` (fetch) |
| Стилізація, теми | `index.css` (CSS-змінні, `data-theme="dark"`, адаптивні медіазапити) |
| Оптимізація | `React.lazy` + `Suspense` (маршрути), `useMemo` (списки), стабільні `useCallback` |
| Безпека | `ProtectedRoute`, `safeRedirectPath`, RLS, відсутність `dangerouslySetInnerHTML`, `rel="noopener noreferrer"`, ключі лише в `.env` |
| Доступність | skip-link, `aria-*` у формах (`FormField`), `role="alert"/"status"`, `aria-pressed` |

## 4. Тестування

- `npm test` — модульні тести (`tests/`): валідація, безпечний редирект, демо-сервіси авторизації та замовлень.
- Ручний сценарій перевірки: реєстрація → меню → деталі страви → кошик → оформлення → перегляд →
  редагування → видалення → профіль → вихід/вхід іншим акаунтом (список замовлень порожній).

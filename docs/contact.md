# Опис нової сторінки «Контакти» — `/contact`

Тексти англійською, дослівно як тут. Ширини: 375, 768, 1024, 1440 px.
Шапка і футер спільні для всіх сторінок ([layout.md](layout.md)), вони вже в `src/app/(site)/layout.tsx`.
Навігація: на `/contact` у шапці активний пункт Contact (`aria-current="page"`, світла пілюля `accent-soft`); на 375 і 768 пункти в меню за кнопкою, там активний пункт теж виділений. Як це працює: [layout.md](layout.md).

Кожна секція — компонент у `src/components/sections/` з id з опису. Секції не мають історій і docs у Storybook. Секції йдуть без `mt-section` між собою: фон і відступи описані в кожній.

Повтори з головної й футера залишені навмисно, вони мають збігатися: «Open to full-time and freelance» (факт, як на `/about`), пошта `perekos98@gmail.com`, посилання Behance https://www.behance.net/81eaad19 і LinkedIn https://www.linkedin.com/in/taya-perekos/ (ті самі, що у футері).

Посилання на сторінці: `mailto`, два зовнішні (нова вкладка, `rel="noopener noreferrer"`). Посилань на неіснуючі сторінки немає. Шапку, футер і заголовок вкладки цей опис не змінює.

## 1. Вступ — `contact-intro`

**Зміст:** білий фон (`canvas`), контент у `max-w-page`, `px-4 md:px-8`.
- `h1` «CONTACT.» великими літерами, жирний, `text-ink`, одним рядком на всю ширину контенту; крапка не текст, а квадрат `bg-accent` (`size-dot`, ≈0.15 висоти літер, `ml-dot-gap`, між «T» і крапкою ≈0.037 розміру шрифту, виміряно). Літери по черзі виїжджають знизу (`animate-rise`, 0.7s, затримка 60ms на літеру, `animation-delay` inline), крапка остання; рядок обрізає літери під собою (`overflow-hidden`). Літери `aria-hidden`, `h1` має `aria-label="CONTACT."`; при `prefers-reduced-motion` літери не виїжджають, а по черзі проявляються на місці. Токен Токен `text-display-fit` (нижче). Горизонтальної прокрутки немає на жодній ширині.
- Під ним по центру абзац: «Tell me about a project or just say hello. Write in whatever way is easiest for you.» (слова «project», «hello», «easiest» у `<span class="text-accent">`, без жирності) `text-lead`, `uppercase`, `text-justify`, остання лінія по центру (`text-last-center`), `max-w-content`, `mx-auto`.

- **375, 768, 1024, 1440:** та сама будова. Розмір `h1` плавно росте з шириною (`clamp`), на 1280 і далі обмежений шириною контенту.

**Компоненти:** немає, розмітка на токенах.

## 2. Канали зв'язку — `contact-channels`

**Зміст:** секція `bg-accent` на всю ширину екрана. Внутрішнього `max-w-page` немає: плитки від краю до краю блоку з полем `p-2` (виняток із `px-4 md:px-8`, дозволений лише для цієї секції). Між плитками `gap-2`: це й є тонкі акцентні лінії (проміжок показує `bg-accent`). Усі плитки `bg-canvas rounded-tile`, внутрішні відступи `p-4 md:p-6`. Невидимий `h2` `sr-only`: «Contact channels».

Плитки:
- **Email** (велика). Мітка «/ EMAIL» (`text-caption text-ink-muted`). Адреса — посилання `mailto:perekos98@gmail.com`, `text-lead text-ink` (на крок менше за `text-heading`; 24px, вміщається в один рядок і на 375, тож перенос перед «@gmail.com» лише про запас): «perekos98» `font-light`, «@gmail.com» `font-normal`. Рядок може переноситися лише перед «@gmail.com» (на 375); посеред слова не ламається. Адреса лишається текстом: її можна виділити й скопіювати вручну. Стани посилання як у `TextLink`: hover `accent`, focus `outline-ink`.
  Під адресою `Button primary` «Copy email» (існуючий hover `Button`, без змін). Клік копіює адресу (`navigator.clipboard.writeText`) і на 2 секунди змінює текст кнопки на «Copied ✓»; якщо копіювання не вдалося (виняток або API недоступний), на 2 секунди показує «Copy failed». Потім текст повертається до «Copy email». Повторний клік під час показу скидає таймер. Таймер чиститься при розмонтуванні. Кнопку не вимикаємо. Поруч прихований `<span role="status" class="sr-only">` дублює поточний текст, щоб скрінрідер його проголосив.
  - **375:** кнопка на всю ширину плитки (обгортка, як у `ContactForm`).
- **Behance.** Мітка «/ BEHANCE», назва «Behance» (`text-lead font-semibold`), підпис «My design projects» (`text-caption`), у куті тонка стрілка `ArrowUpRight` без круга (28px, кольору тексту, декоративна, `aria-hidden`; не вкладена кнопка). Вся плитка — `<a href="https://www.behance.net/81eaad19" target="_blank" rel="noopener noreferrer">` з прихованим текстом «(opens in a new tab)». Hover: `bg-ink text-canvas` (і стрілка, і підписи; `ink-muted` на hover не лишається). Focus `outline-ink`. Стану disabled немає: виняток із правила про чотири стани для посилань-плиток.
- **LinkedIn.** Мітка «/ LINKEDIN», назва «LinkedIn», підпис «Work and experience», така сама стрілка. Посилання https://www.linkedin.com/in/taya-perekos/, усе решта як у Behance.
- **Reply time.** Мітка «( REPLY TIME )», великий текст «1 DAY» (`font-bold`), підпис «Within one working day». Не інтерактивна. Розмір «1 DAY»: `text-heading` на 375 і 768; з 1024 `text-display`, якщо вміщається в плитку, інакше `text-heading` (перевірити вимірюванням на 1024 і 1440, результат записати сюди). **Виміряно:** «1 DAY» у `text-display` має ширину ≈275px; вміст плитки на 1024 — 198px (не вміщається), на 1280 — 262px (ні), на 1440 — 302px (так). `xl:` діє з 1280, тож `text-display` переповнив би плитку між 1280 і ≈1330. Тому `text-heading` на всіх ширинах.
- **Фігура.** `src/assets/hero-orbits.png` через `next/image` (`alt=""`, `object-contain`, декоративна), `overflow-hidden` на плитці, щоб фігура не виходила за плитку й не давала горизонтальної прокрутки. Фігура повільно плаває й трохи обертається (`motion-safe:animate-float`; при `prefers-reduced-motion` стоїть). Унизу, з відступами `p-2` від країв плитки, матова плашка (`bg-canvas/60 backdrop-blur-md rounded-tile p-4`, без обводки, шаром вище фігури) з текстом «Open to full-time and freelance» (`text-caption text-ink`). Мітки над плиткою немає.

- **1440, 1024:** сітка `grid-cols-4`. Email `col-span-3` у першому ряду; фігура в четвертій колонці на два ряди; у другому ряду Behance, LinkedIn, Reply time по колонці.
- **768:** `grid-cols-2`: Email на всю ширину; Behance і LinkedIn; Reply time і фігура (фігура на висоту ряду).
- **375:** одна колонка: Email, фігура (`aspect-cover`), Behance, LinkedIn, Reply time. Порядок змінюється лише візуально (`order-*`), у DOM фігура остання.

Інтерактивні плитки й кнопка не нижче 44px по висоті.

**Компоненти:** `Button` (Copy email), `TextLink` для адреси, якщо вміє успадковувати розмір тексту; якщо ні, `<a>` з тими самими станами. Решта — розмітка на токенах.

## 3. Форма — `contact-form`

**Зміст:** білий фон, `mt-section-compact`, контент у `max-w-page`, `px-4 md:px-8`. Ця секція стоїть між акцентним блоком і акцентним футером, щоб вони не зливалися; відступ перед футером дає його `mt-section`.
- Контент у компактному блоці по центру: `mx-auto max-w-compact` (960px) замість повної `max-w-page`.
- `h2` «Or write here»: `text-heading font-normal text-ink`, «here» — `text-accent`; під ним два короткі рядки `text-caption text-ink-muted`: «Three fields, nothing else.» і «I reply within one working day.».
- Та сама форма, що на головній: компонент `ContactForm` без власної карточки, з тими самими полями, перевіркою, Server Action `submitContact` і текстами. Відмінність одна: проп `showFallbackContact={false}` ховає лише блок «Prefer email? … I reply within one working day.». Текст збою (з адресою) лишається. Ідентифікатори полів ті самі (`contact-name`, `contact-email`, `contact-message`): на сторінці одна форма.

- **1440, 1024:** сітка на 12 колонок: заголовок із рядками ліворуч (5 колонок), форма праворуч (7 колонок).
- **768, 375:** одна колонка: заголовок, рядки, під ними форма.

**Компоненти:** `ContactForm` (разом із `FormField`, `Button`).

## Що додати в систему

- **`text-display-fit`** — розмір `h1` «CONTACT.» лише для `/contact`: `clamp(...)` від ширини контейнера (`cqw`: `@container` навколо `h1` дорівнює ширині контенту, тож слово заповнює її точно і без впливу смуги прокрутки); коефіцієнт 5.03 (ширина «CONTACT.» ≈5.023 em) підібраний вимірюванням на 375, 768, 1024, 1440 і 1280, так щоб слово займало ширину контенту без горизонтальної прокрутки. Висота рядка, трекінг і жирність як у `display`.
- **`text-last-center`** — утиліта `text-align-last: center` (у `globals.css`, `@utility`), лише для абзацу вступу `/contact`.
- **`rounded-tile`** (10px) — радіус плиток каналів `/contact`.
- **`font-light`** — прийнятий клас жирності; лише для «perekos98» у плитці Email.
- **Матове скло** (`bg-canvas/60 backdrop-blur-md`) — дозволене також для плашки «Open to full-time and freelance» у плитці-фігурі `/contact`.
- **Проп `showFallbackContact`** в `ContactForm` (за замовчуванням `true`).
- Оновити `Foundations/Tokens` (нові токени, `font-light`) `ContactForm` лежить у `sections`, історії в Storybook не має, тож її не чіпаємо.
- Після змін у `@theme` перезапустити `npm run dev`.

- **`animate-rise`** (0.7s, літера виїжджає знизу; затримку задає розмітка; при `prefers-reduced-motion` лише проявлення), лише `h1` `/contact`.
- **`size-dot`** (`--spacing-dot`, 0.11em) і **`ml-dot-gap`** (`--spacing-dot-gap`, 0.03em) — розмір квадратної крапки `h1` і її відступ від літери; лише `/contact`.
- **`max-w-compact`** (`--container-compact`, 960px) — компактний блок по центру; лише секція `contact-form`, для сторінок.

## Перевірити при реалізації

- «@gmail.com» (`text-lead font-normal`) на 375 вміщається в плитку; якщо ні, дозволити `overflow-wrap: anywhere` як запас, без горизонтальної прокрутки.
- «1 DAY» у `text-display` на 1024 і 1440.
- Фігура й плашка на 375 (`aspect-cover`), 768 (поруч із Reply time), 1024 і 1440 (висока).
- Усі ширини без горизонтальної прокрутки; Tab проходить Email, Copy email, Behance, LinkedIn, поля форми.

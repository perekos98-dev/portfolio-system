@AGENTS.md

# Проєкт і стек

Сайт-портфоліо Taisiia Perekos (Web & Mobile UI/UX Designer) на власній дизайн-системі. Головна зібрана в `src/app/(site)/page.tsx` із секцій у `src/components/sections` (опис: `docs/homepage.md`), сторінка `/about` — у `src/app/(site)/about/page.tsx` (опис: `docs/about.md`), сторінка `/contact` — у `src/app/(site)/contact/page.tsx` (опис: `docs/contact.md`), сторінки `/work` і `/work/[slug]` — у `src/app/(site)/work` (опис: `docs/work.md`).

- Next.js (App Router), TypeScript, Tailwind CSS.
- Анімації на JavaScript (скрол, послідовна поява) роблять на GSAP (`gsap`, `@gsap/react`), див. розділ «Анімація».
- Storybook (`@storybook/nextjs-vite`) показує токени й компоненти окремо від сайту.
- Компоненти лежать у `src/components`, картинки в `src/assets`, шрифт у `src/app/fonts.ts`.
- Кореневих layout два (route groups, адреси не змінюються): `src/app/(site)/layout.tsx` — сайт (шапка, футер, фон, шрифт, `globals.css`), `src/app/(keystatic)/layout.tsx` — адмінка `/keystatic` на весь екран без нічого від сайту.

# CMS Keystatic

- На живому сайті GitHub-режим (репозиторій `perekos98-dev/portfolio-system`, збереження комітяться в `main`). Локально за замовчуванням локальний режим: `npm run dev`, адреса `http://localhost:3000/keystatic`.
- GitHub-режим локально: `NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev`, адреса `http://127.0.0.1:3000/keystatic`.
- Конфіг: `keystatic.config.ts` у корені. Сторінка адмінки: `src/app/(keystatic)/keystatic/`, API: `src/app/api/keystatic/[...params]/route.ts`.
- Колекція `work` (кейси): `content/work/<slug>/index.mdoc`; поля: title+slug, role, year, order, tags, summary, cover, coverAlt, draft, ogImage, content (markdoc). Slug лише `a-z`, цифри й дефіс (regex у конфігу).
- Картинки кейсів: `public/images/work/<slug>/` (Keystatic сам додає теку зі slug, у шляху конфіга `{slug}` не пишемо). Виняток із правила про `src/assets`: ці картинки завантажує адмінка.

# Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

# Кольори

Усі токени оголошені в `@theme` у `src/app/globals.css`. Стандартні палітра, розміри тексту й радіуси Tailwind скинуті, тож існують лише токени. Назви за роллю, не за значенням. Класи: `bg-*`, `text-*`, `border-*`.

- `canvas`: фон сторінки, текст на `accent` (`bg-canvas`, `text-canvas`).
- `surface`: підкладка полів і карток, заливка вимкнених елементів (`bg-surface`).
- `line`: декоративні лінії, межі карток і полів, роздільники (`border-line`).
- `accent`: головний акцент: основна кнопка, активний пункт, крапки, виділене слово (`bg-accent`, `text-accent`).
- `accent-soft`: світла підкладка під акцентом, фон hover і кнопки `soft` (`bg-accent-soft`).
- `accent-medium`: лише лінія й крапка кроку 2 секції `about-experience`, не для тексту (`border-accent-medium`, `bg-accent-medium`).
- `ink`: основний текст і контур фокуса (`text-ink`, `outline-ink`).
- `ink-muted`: другорядний текст і кнопки `secondary` (`text-ink-muted`, `border-ink-muted`).
- `ink-subtle`: лише тексти кроку 1 секції `about-experience`, світліший за `ink-muted`, на `canvas` (`text-ink-subtle`).
- `danger`: помилка, текст і межа поля (`text-danger`, `border-danger`).

# Типографіка

- Шрифт `font-sans`: Inter (`next/font`, latin і cyrillic), запасні Helvetica Neue, Arial, sans-serif.
- Розміри `text-*` (висота рядка вбудована): `caption`, `body`, `button` (жирність 600), `lead`, `heading`, `display` (трекінг −0.03em, жирність 700). Приклад: `text-lead`.
- `text-display-xl` (110px; висота рядка, трекінг і жирність як у `display`): лише для `h1` сторінки `/about` на `xl:`.
- `text-about` (28px, висота рядка 1.5): лише абзац секції `about` головної і текст розділу «Overview» на `/work/[slug]`, від `lg:`.
- Лише для `/about`: `text-title` (36px, `h2` «HOW I THINK», «EXPERIENCE» і «TOOLS», «LET'S» у `about-cta`; виняток поза `/about`: перша частина назви кейсу в списку `/work`), `text-intro` (20–22px, абзац вступу від `lg:`; виняток поза `/about`: текст розділу «Overview» на `/work/[slug]` нижче `md:`), `leading-display` (0.9, рядки `h1` від `lg:`).
- Лише для `/contact`: `text-display-fit` (`clamp` від ширини контейнера (`cqw`), `h1` «CONTACT.» в один рядок; висота рядка, трекінг і жирність як у `display`), `text-last-center` (`text-align-last: center`, абзац вступу), `size-dot` (0.11em) і `ml-dot-gap` (0.03em): розмір і відступ квадратної крапки `h1`.
- `text-heading-fit` (`heading`, але менший на дуже вузькому екрані, щоб довге слово не розривалося; `cqw` від `@container`): лише жирна частина `h1` сторінки кейсу до `lg:`.
- `text-menu` (30px, жирність 500, трекінг −0.02em): лише пункти відкритого мобільного меню `Navigation`.
- `tracking-logo` (−0.1em): лише для «T.» у логотипі шапки.

# Відступи, радіуси й пропорції

- Відступи окремих токенів не мають: лише кроки Tailwind 2, 3, 4, 6, 8 (8, 12, 16, 24, 32 px), напр. `p-4`, `gap-6`.
- Радіуси: `rounded-control` (кнопки, поля, 9999px), `rounded-card` (картки, 16px), `rounded-tile` (плитки каналів `/contact` і рамка даних проєкту на `/work/[slug]`, 10px), `rounded-panel` (лише плашки кейсу `/work/portfolio-site`, 24px).
- Пропорції картинок: `aspect-hero` (1/1), `aspect-cover` (4/3), `aspect-card` (16/10, обкладинка картки кейсу); стандартні `aspect-*` Tailwind збережені.
- Токени розкладки, лише для розкладки сторінок і секцій, не для компонентів системи: `max-w-page` (1280px, ширина контенту), `*-section` (160px, відстань між секціями, напр. `mt-section`), `*-section-compact` (80px, компактна відстань, сторінка `/about`), `*-rhythm` і `*-rhythm-wide` (64px і 112px, відстань між секціями головної: `mt-rhythm lg:mt-rhythm-wide`), `w-figure` (42%, блок фігури першого екрана), `max-w-lead` (28rem, абзац першого екрана), `max-w-compact` (960px, компактний блок по центру, лише секція `contact-form` на `/contact`), `max-w-content` (40rem, текстові блоки й форма в секціях).

# Анімація

## GSAP

- Для появи блоків при скролі, послідовної появи (карток) та іншого руху, яким керує JavaScript, використовуємо лише GSAP. Інших бібліотек анімацій не додавати.
- `gsap`, `ScrollTrigger` і `useGSAP` імпортувати тільки з `@/lib/gsap` (там реєструються плагіни; новий плагін додавати туди).
- Код анімацій: клієнтські компоненти (`"use client"`) у `src/components/motion/`, які обгортають вміст; секції лишаються серверними. Це не компоненти системи: історій і docs не мають.
- Анімувати через `useGSAP` зі `scope` (ref). Рухати лише `transform` і `opacity`.
- Без JavaScript вміст має бути видимим: не ховати його класами чи CSS.

## Зменшений рух

При `prefers-reduced-motion: reduce` на сайті ніщо не рухається й не змінює розмір, але плавне проявлення та перехід між сторінками лишаються.

- Поява (перший екран і при скролі): лише прозорість. Літери заголовків проявляються по черзі без виїзду, фото проявляються без розкриття, лінії проявляються без малювання.
- Декоративні фігури не крутяться й не плавають, курсор не блимає, текст не друкується.
- Наведення й натискання: кнопки, картки, обкладинки, стрілки, логотип не змінюють розмір і положення. Зміна кольору й тінь картки лишаються.
- У коді: токени появи (`animate-enter`, `-appear`, `-card`, `-rise`, `-reveal*`) у `globals.css` самі стають проявленням, пишуться без префікса. Усе, що рухає чи масштабує (`animate-float*`, `animate-turn`, `hover:scale-*`, `translate-*`), лише через `motion-safe:`. У GSAP через `gsap.matchMedia()` для `reduce` лише `opacity`. Новий токен появи додавати і в блок `reduce`.
- Скіли GSAP лежать у `.claude/skills/gsap-*`.
- Правила руху саме цього проєкту зібрані в скілі `project-motion` (`.claude/skills/project-motion/SKILL.md`): перед будь-якою зміною анімації, новою секцією чи сторінкою викликай його разом зі скілами GSAP. Після повернення на сторінку всі блоки мають бути видно.

## Поява при скролі

Усе нижче першого екрана зʼявляється при скролі, кожен елемент один раз. Робить це `ScrollReveal` (`src/components/motion`): він обгортає вміст сторінок `/`, `/about`, `/contact`, `/work/[slug]` і футер. Секції лишаються серверними й лише позначають елементи `data-reveal`. Нові секції позначати так само.

- `title`: заголовок літерами знизу (`RiseWords scroll`, для номера й тире `RevealMark`; `h*` має `aria-label`).
- `block`: текст, рядки, картки, кнопки (зʼявляються зі зсувом угору, по черзі). `fade`: лише прозорість.
- `card`: картка кейсу (`WorkCards reveal`, рядки `WorkRows`): проявляється й трохи піднімається, 800 мс, інтервал між картками 0,25 с; на відміну від решти, зʼявляється знову при кожному відкритті сторінки. На `/work` ще й `enterDelay`: картки першого екрана виходять так само по черзі (CSS `animate-card`), решта при скролі.
- `line`, `line-y`: лінія малюється (`RevealLine` замість `border-*`).
- `photo`: розкриття згори вниз (`RevealPhoto`).

Не ставити `data-reveal="block"` на елемент із класами `translate-*`, `scale-*` чи `transition-transform`: обгорнути його.

## Перехід між сторінками

Під час переходу за посиланням стара сторінка згасає за 0,1 с, потім нова проявляється за 0,2 с (змінюється лише прозорість, нічого не рухається й не розтягується): `<ViewTransition>` з React у `PageTransition` (`src/components/motion`), стилі в `globals.css` (поза `@theme`). Кожна сторінка (і `not-found`) обгортає ним увесь свій вміст зовні, не в `layout`. Шапка має власний `view-transition-name: site-header` і не анімується. Футер згасає й проявляється разом зі сторінкою (`FooterTransition`). Кнопки «назад» і «вперед» браузера перемикають сторінку без перетікання. При `prefers-reduced-motion` перехід такий самий.

## CSS-анімації

Прості декоративні анімації та вихід першого екрана лишаються на токенах.

Вихід першого екрана (кожна сторінка, при кожному відкритті) зроблений на CSS, а не на GSAP: без блимання до запуску JavaScript і без зайвої затримки LCP. Затримки задаються в розмітці (`animationDelay`), увесь вихід до 1,5 с (виняток: картки `/work`). Без `motion-safe:` (див. «Зменшений рух»).

- `animate-enter`: текст і блоки зʼявляються зі зсувом угору.
- `animate-card`: лише картки кейсів на першому екрані `/work`.
- `animate-appear`: поява фігури першого екрана головної (на обгортці; `animate-turn` лишається на картинці).
- `animate-reveal` і `animate-reveal-content`: розкриття згори вниз, разом через `RevealDown`.
- `animate-reveal-slow` і `animate-reveal-content-slow`: довше розкриття з мʼякою зупинкою, лише фото на `/about` (`RevealDown slow`).

Декоративні:

- `animate-float`, `animate-float-reverse`: повільне плавання з легким обертанням декоративних фігур (два напрямки). Лише через `motion-safe:`.
- `animate-float-slow`, `animate-float-slow-reverse`: те саме плавання, повільніше; лише фігури кейсу `/work/portfolio-site`. Лише через `motion-safe:`.
- `animate-turn`: повний оберт фігури першого екрана головної (і фігур кейсу `/work/portfolio-site`). Лише через `motion-safe:`.
- `animate-rise`: літери `h1` виїжджають знизу на всіх сторінках (`RiseLetters`; для заголовків, що переносяться, `RiseWords` з утилітою `clip-rise`). Затримка на літеру задається в розмітці: 35ms для довгих заголовків, 60ms для коротких («CONTACT.»). Такий `h1` має `aria-label`. Виняток: на `/work` `h1` візуально прихований (`sr-only`), без літер. Без `motion-safe:`.
- `animate-blink`: миготливий декоративний курсор у смузі `about-question`. Лише через `motion-safe:`.

# Компоненти

Кожен має історію `Components/<Назва>` і docs `<Назва>.mdx` поруч у `src/components`.

- `Button`: кнопка. Варіанти `primary`, `secondary` (межа `ink-muted`), `soft` (на `accent-soft`), `outline` (межа `accent`); з `href` це посилання (`next/link`); розміри `md`, `lg`; стани default, hover, focus, disabled, loading. Вимкнена через `aria-disabled`, пояснення під нею: проп `disabledReason`. Відправка: проп `loading` (нативний `disabled`, `aria-busy`, вигляд як у вимкненої, текст у children).
- `FormField`: поле з підписом над ним (`label`) на `surface` з тонкою межею `line`, hover `accent-soft`. Типи `text`, `email`, `tel`, багаторядкове `multiline` (з `rounded-card`, решта `rounded-control`); стани default, hover, focus, заповнене, помилка, disabled (`canvas`, межа `line`, без hover). Помилка: проп `error` (текст `danger`, іконка, межа `danger`, прихований префікс «Error:»). Підказка: проп `hint` (замість неї показується помилка). Також `id` і `autoComplete`.
- `Navigation`: пункти меню (`items` з `label` і `href`, `menuLabel`, `closeLabel`, `footer`). Активний пункт визначається сам через `usePathname`: пілюля `accent-soft` з текстом `accent`, `aria-current="page"`. Нижче 1024 px лише кругла кнопка (іконка, `aria-expanded`, `aria-controls`), відкрите меню (disclosure, без `role="menu"`) лежить під шапкою на всю ширину, закривається Escape, вибором пункту і зміною маршруту; батько (шапка) має бути `relative`.
- `LanguageSwitcher`: перемикач мов (`languages` з `code` і `label`, `defaultValue`, `onChange`). Вибрана мова на `accent` (`aria-pressed`), решта `ink-muted`.
- `LabelList`: рядок коротких міток із крапкою `accent` між ними (`items`, `inverse` для смуги `accent`: текст `canvas`, крапки `accent-soft`). Не інтерактивний.
- `TextLink`: текстове посилання (`href`, `children`, `external`, `disabled`, `inverse`); адреса сторінки сайту (з `/`) відкривається через `next/link`. `text-ink` з підкресленням, hover `accent`, focus `outline-ink`, disabled `ink-muted` з `aria-disabled`. `inverse` для смуги `accent`: `text-canvas` з підкресленням, hover `accent-soft`, focus `outline-canvas`, disabled `accent-soft`. `external`: нова вкладка, тонка SVG-стрілка (`ArrowUpRight`; символ ↗ не писати, на iPhone це емодзі) і прихований текст «(opens in a new tab)» для скрінрідера.

# Правила

- Кольори, розміри тексту, радіуси й пропорції картинок тільки з токенів. Нові кольори не додавати.
- Класи, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `rounded-md`), не використовувати: вони мовчки не працюють.
- Відступи в компонентах лише з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8 у класах). Виняток: список кейсів `/work` (`WorkRows`): 48px між рядками (`gap-12`) і стрілка `size-12` від `lg:`. Токени розкладки (`max-w-page`, `*-section`, `*-section-compact`, `*-rhythm`, `*-rhythm-wide`, `w-figure`, `max-w-lead`, `max-w-content`) лише на сторінках і в секціях. Ширина контенту й відстань між секціями тільки через них; бічні поля з кроків системи (`px-4 md:px-8`). Виняток: секція `contact-channels` на `/contact` (акцентний блок на всю ширину, плитки з полем `p-2` і проміжком `gap-2`).
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#...]`) заборонені.
- Прийняті стандартні класи Tailwind, окремих токенів не створюємо й не змінюємо: жирність (`font-normal`, `font-semibold`, `font-bold`, `font-light` лише для «perekos98» у плитці Email на `/contact`, великого абзацу секції `about` головної від `lg:` і тонкої частини великого заголовка сторінки `/work/[slug]`), товщини (`border-2`, `outline-2`, `outline-offset-2`, `underline-offset-4`), hover-анімація (`motion-safe:hover:scale-105`, `motion-safe:transition-transform`, лише через `motion-safe`), переходи станів кнопок, карток кейсів і полів (`motion-safe:transition`, `motion-safe:transition-colors`, `motion-safe:duration-200`, `motion-safe:duration-300`, `motion-safe:ease-out`, `motion-safe:active:scale-98`; `outline-ink` стоїть постійно, щоб контур фокуса не анімувався), тінь під фото картки кейсу при наведенні (`group-hover:shadow-lg`, `motion-safe:transition-shadow`).
- `backdrop-blur-md` і прозорість токена з `/60` (`bg-canvas/60`) прийняті лише для однієї матової плашки секції Contact головної (там `bg-surface/60`), матових карток 01 та 02 секції `about-thinking` на `/about` і плашки «Open to full-time and freelance» у плитці-фігурі `contact-channels` на `/contact`; в інших місцях не використовувати. Ще один виняток: матові плашки кейсу `/work/portfolio-site` (`bg-surface/60 backdrop-blur-md`), там же рамка `border-6 border-accent` і `lg:text-justify lg:hyphens-auto`.
- Готові компоненти використовувати замість нових. Бракує елемента: перелічити, чого бракує, і спитати мене.
- Кожен інтерактивний елемент має стани default, hover, focus і disabled; поле форми ще й помилку.
- Вимкнена кнопка через `aria-disabled` з поясненням (`disabledReason`).
- Картинки лежать у `src/assets` і імпортуються (`import img from "@/assets/..."`), не з `public/`.
- Після змін у компоненті оновлювати його історію й документацію в Storybook. У docs без чисел (hex, px, контраст): назви токенів.
- Після змін у `@theme` перезапускати `npm run dev`, інакше нові класи не зʼявляться.
- Ширини в класах: 375 без префікса, 768 `md:`, 1024 `lg:`, 1440 `xl:` (діє від 1280). Меню в шапці розгортається в рядок від `lg:`. `sm:` і `2xl:` не використовувати.
- Секції сторінок: кожна окремий компонент у `src/components/sections/`. Це не компоненти системи: історій і docs у Storybook не мають.
- Тексти сторінок брати з макета, посилання на ще не існуючі сторінки робити якорями на секції (`#cases`), щоб не було 404.
- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють.

# Форма заявки

- Server Action `submitContact` лежить у `src/app/actions/contact.ts`; тексти й перевірка в `src/lib/contact-form.ts`, форма в `src/components/sections/ContactForm.tsx`.
- Лист надсилається через Resend (`resend.emails.send()`, клієнт створюється всередині функції). Будь-яка помилка (немає ключа, виняток, `error` у відповіді) дає статус `failed` без стирання введеного.
- Ключ лежить у змінній `RESEND_API_KEY` у `.env.local` і в налаштуваннях проєкту на Vercel. У код його не записувати.
- Файли `.env*` не читаємо (правило deny в `.claude/settings.json`); вони в `.gitignore`.

# Посилання

- План сайту: `plan.html` (у корені проєкту).
- Опис головної сторінки (секції, id, поведінка на 375, 768, 1024, 1440): `docs/homepage.md`.
- Опис сторінки «Контакти» `/contact` (секції, id, поведінка на 375, 768, 1024, 1440): `docs/contact.md`.
- Опис сторінок робіт `/work` і `/work/[slug]`: `docs/work.md`.
- Опис сторінки «Про мене» `/about` (секції, id, поведінка на 375, 768, 1024, 1440): `docs/about.md`.
- Спільне для всіх сторінок (навігація, футер, обгортка): `docs/layout.md`.
- Storybook: `npm run storybook`, адреса `http://localhost:6006` (токени на сторінці `Foundations/Tokens`).

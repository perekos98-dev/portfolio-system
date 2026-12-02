# Опис головної сторінки

Мова сайту англійська; українська й іспанська версії з'являться пізніше. Ширини: 375, 768, 1024, 1440 px.
Блоків «Обрані роботи» і «Як я працюю» на головній поки немає: вони повернуться на тижнях 5–6 разом зі сторінками кейсів.

Усі посилання на сторінці — якорі на секції головної, `mailto` або зовнішні адреси. Посилань на неіснуючі сторінки немає.

## 1. Навігація — `nav`

`id="nav"` стоїть на `header`.

**Зміст:** логотип «.perekos T.» (веде на `#top`) ліворуч на всіх ширинах; пункти Skills → `#skills`, About → `#about`, Contact → `#contact`; перемикач мов EN, UA, ES.
Активний пункт під час прокрутки не підсвічується. Кнопки «Зв'язатися» в шапці немає: цю роль виконує кнопка першого екрана. UA і ES поки не перемикають сторінку (це кнопки, а не посилання).

- **375:** перший рядок — логотип і кнопка «Menu»; другий рядок — перемикач мов. Відкрите меню лежить поверх сторінки й закривається Escape.
- **768:** логотип ліворуч, пункти в рядок по центру, перемикач мов праворуч.
- **1024:** логотип ліворуч, пункти в рядок по центру, перемикач мов праворуч.
- **1440:** логотип ліворуч, пункти в рядок по центру, перемикач мов праворуч.

**Компоненти:** `Navigation`, `LanguageSwitcher` (кнопка «Menu» — `Button` усередині `Navigation`).

## 2. Перший екран — `hero`

**Зміст:** як зараз у `page.tsx`: абзац «I design intuitive websites and mobile experiences that connect user needs with business goals.», мітки WEBSITES · WEB SERVICES · MOBILE APPS, заголовок «WEB & MOBILE UI/UX DESIGNER.», фігура з орбітами. Дві кнопки в ряд праворуч унизу, звичайної ширини: «About Me» (`primary`, `#about`) і «Contact Me» (`soft`, `#contact`); на 375 так само в ряд, переносяться, якщо не вміщаються.

- **375:** як зараз: текст, під ним обрізана фігура на всю ширину, далі заголовок і кнопка.
- **768:** фігура праворуч біля краю екрана, на `top-6` нижче шапки (під шапку не заходить).
- **1024:** як зараз: вміст по центру екрана по вертикалі, кнопка на нижній лінії заголовка.
- **1440:** як зараз, заголовок `text-display`.

**Компоненти:** `Button`, `LabelList`.

## 3. Навички — `skills`

**Зміст:** смуга `bg-accent` на всю ширину екрана (фон на самій `section`, контент усередині в `max-w-page`, `px-4 md:px-8`, `py-6 md:py-8`). На смузі лише `text-canvas` і `text-accent-soft`; `accent-soft` тільки на великому тексті (слова маніфесту), дрібний текст `canvas`: контраст `accent-soft` на `accent` трохи нижчий за AA для дрібного тексту.

1. `h2` «01 — Skills»: `text-caption`, великими літерами, «01» у тонкій рамці `border border-canvas`.
2. Маніфест (абзац, `font-normal`, великими літерами): «UI/UX, web and mobile design built in Figma and AI tools to make products that are clear, useful and easy to use.»; слова «web», «mobile design», «AI tools», «useful» — `text-accent-soft`.
3. Напрямки (список): три рядки з лінією `border-t border-canvas` зверху, `py-4` (з 768 `py-6`). У рядку номер (`text-caption`), назва `h3` (`text-lead`, `font-semibold`), опис (`text-caption`): 01 UI/UX Design — «Clear flows, wireframes and a UI kit.»; 02 Web Design — «Websites with a strong visual concept.»; 03 Mobile Design — «App screens easy to use every day.»
4. Інструменти: абзац «Figma for interfaces. Claude, ChatGPT and Midjourney for ideas, texts and visuals. Claude Code turns designs into live sites.» (`text-caption`), під ним мітки-капсули Figma, Claude, Claude Code, ChatGPT, Midjourney (звичайна розмітка `li`: `border border-canvas rounded-control px-3 py-2`, `text-caption`, `flex-wrap gap-2`; не інтерактивні).

Про конкретні проєкти в секції нічого немає: кейсів ще нема.

- **375:** одна колонка: підпис, маніфест `text-lead`, напрямки (номер, назва, опис стовпчиком), потім інструменти. Звичайне вирівнювання тексту.
- **768:** одна колонка, маніфест `text-heading`; рядок напрямку — сітка на 6 (номер 1, назва 2, опис 3); абзац інструментів `text-justify` з `hyphens-auto` (мова з `lang="en"` на `html`). Напрямки над інструментами.
- **1024:** маніфест `text-justify`. Під ним сітка на 3 колонки: інструменти ліворуч (третина), напрямки праворуч (дві третини).
- **1440:** як на 1024.

**Відступ від першого екрана:** `mt-section` на всіх ширинах. Візуально до кнопки «Contact Me» ще додається нижній відступ першого екрана (`pb-4`, з 768 `pb-8`) у `HeroSection`; він лишається, щоб кнопка не стояла впритул до краю першого екрана. Окремого компактного відступу для 375 у системі немає.

**Компоненти:** немає, розмітка на токенах.

## 4. Про мене — `about`

**Зміст:** біла секція без смуги (щоб не було двох акцентних смуг поспіль), `mt-section scroll-mt-8`, контент у `max-w-page`, `px-4 md:px-8`. Тонкі лінії `border-line`, `font-normal`.

1. `h2` «02 — About»: `text-caption`, великими літерами, `text-ink-muted`, «02» у тонкій рамці `border border-ink-muted`.
2. Абзац `text-body text-ink`, вирівняний по ширині (`text-justify`, `hyphens-auto`): «I'm a Web & Mobile UI/UX designer. I design websites and mobile apps. I worked at a design agency on websites, redesigns and interface improvements. In my projects I cover the full path: research, user flows, wireframes, a UI kit and final screens.»
3. Портрет `src/assets/about-portrait.jpg` (`next/image` з `fill`, `object-cover`, `rounded-card`, `aspect-4/5` на всіх ширинах), alt «Stylised portrait of Taisiia Perekos».
4. Три факти (`border-t border-line py-3`, підпис `text-caption text-ink-muted` над значенням `text-body`): Directions — Web, Mobile; Experience — Design agency; Status — Open to full-time and freelance.

- **375:** одна колонка: підпис, портрет, абзац, факти один під одним.
- **768:** три колонки: портрет ліворуч (третина), справа підпис і абзац; факти нижче на всю ширину в три колонки (`gap-6`).
- **1024:** сітка на 12 колонок: портрет ліворуч на 5 колонок, на два рядки; справа 7 колонок: зверху підпис і абзац, знизу, біля нижнього краю портрета, три факти в ряд.
- **1440:** як на 1024 (контент обмежений `max-w-page`).

**Компоненти:** немає, текст на токенах.

## 5. Форма заявки — `contact`

**Зміст:** заголовок «Looking for a designer?», підзаголовок «Tell me about your project, freelance task or vacancy.», поля Name, Email, Message (підказка «Up to 1000 characters»), кнопка «Send Request», рядок «I reply within one working day.», рядок «Prefer email? perekos98@gmail.com» (адреса — `mailto`).
Кнопка не вимикається; під час надсилання показує «Sending…». Надсилання (Server Action і Resend), тексти помилок, стани відправки, успіху й збою — кроки 4–5, тексти з таблиці текстів форми.

- **375:** одна колонка, поля й кнопка на всю ширину.
- **768:** одна колонка, ширина форми обмежена `max-w-content`.
- **1024:** ліворуч заголовок, підзаголовок і рядок «Prefer email? …»; праворуч форма, під кнопкою рядок «I reply within one working day.».
- **1440:** як на 1024.

**Компоненти:** `FormField` (Name — `text`, Email — `email`, Message — багаторядковий варіант), `Button`, `TextLink`.

## 6. Футер — `footer`

**Зміст:** «© 2026 Taisiia Perekos»; посилання: perekos98@gmail.com (`mailto`, текст — сама адреса), Behance https://www.behance.net/81eaad19 і LinkedIn https://www.linkedin.com/in/taya-perekos/ (обидва в новій вкладці).

- **375:** усе одне під одним.
- **768:** ім'я й рік ліворуч, посилання праворуч в один рядок (чи вміщується — перевірити під час збірки).
- **1024:** ім'я й рік ліворуч, посилання праворуч в один рядок.
- **1440:** ім'я й рік ліворуч, посилання праворуч в один рядок.

**Компоненти:** `TextLink`.

## Що додати в систему

- **Токен розкладки `max-w-content` (40rem)** — лише для сторінок: абзац «Про мене» і форма на 768.
- **`TextLink`** — новий компонент посилання зі станами default, hover, focus; історія й docs у Storybook. Для email біля форми й посилань футера.
- **`FormField`** — багаторядковий варіант і проп підказки під полем; оновити історію й docs. На кроці форми.

## Зроблено в каркасі сторінки

- Меню: Skills (`#skills`), About (`#about`), Contact (`#contact`).
- Кожна секція — компонент у `src/components/sections/` з id з опису; нові секції поки лише із заголовком.
- Перший екран: лише кнопка «Contact Me» (`primary`, `#contact`).
- Токен `max-w-content` додано в `@theme`, CLAUDE.md і `Foundations/Tokens`.

## Зроблено в секції «Навігація»

- `header#nav` винесено за межі `main`. Сторінка — сітка в один стовпець: шапка в окремому рядку над `main`, а `HeroFigure` (поза `main`, `aria-hidden`) охоплює рядок шапки й рядок першого екрана з `min-h-screen`, тож шапка разом із першим екраном займають висоту екрана, як і раніше.
- `id="top"` стоїть на обгортці сторінки, логотип веде на самий верх.
- 768+: логотип і перемикач у рівних колонках (`flex-1`), меню між ними по центру, між елементами `gap-6`.

## Зроблено в секції «Навички»

- Секцію перероблено на смугу `accent` на всю ширину: підпис, маніфест, напрямки й інструменти. Групи Tools/Focus і `LabelList` із секції прибрано.
- `page.tsx` не змінювався: `main` уже займає всю ширину, тож фон стоїть на `section`.
- Перевірено на 375, 768, 1024, 1440: горизонтальної прокрутки немає, нічого не налазить.

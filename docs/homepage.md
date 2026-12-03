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
- **1024:** маніфест `text-justify`. Під ним сітка на 3 колонки: інструменти ліворуч (третина), напрямки праворуч (дві третини). Ліва колонка розтягнута на висоту списку напрямків: абзац нагорі на рівні верхньої лінії, капсули внизу (`justify-between`). Під останнім рядком (Mobile Design) з lg є нижня лінія `border-b border-canvas`, нижній край капсул лежить на ній. На 375 і 768 нижньої лінії немає.
- **1440:** як на 1024.

**Відступ від першого екрана:** `mt-section` на всіх ширинах. Візуально до кнопки «Contact Me» ще додається нижній відступ першого екрана (`pb-4`, з 768 `pb-8`) у `HeroSection`; він лишається, щоб кнопка не стояла впритул до краю першого екрана. Окремого компактного відступу для 375 у системі немає.

**Компоненти:** немає, розмітка на токенах.

## 4. Про мене — `about`

**Зміст:** біла секція без смуги (щоб не було двох акцентних смуг поспіль), `mt-section scroll-mt-8`, контент у `max-w-page`, `px-4 md:px-8`. Тонкі лінії `border-line`, `font-normal`.

1. `h2` «02 — About»: `text-caption`, великими літерами, `text-ink-muted`, «02» у тонкій рамці `border border-ink-muted`.
2. Абзац `text-body text-ink` (з lg `text-lead`, як маніфест Skills), вирівняний по ширині (`text-justify`, `hyphens-auto`): «I'm a Web & Mobile UI/UX designer. I design websites and mobile apps. I worked at a design agency on websites, redesigns and interface improvements. In my projects I cover the full path: research, user flows, wireframes, a UI kit and final screens.»
3. Портрет `src/assets/about-portrait.jpg` (`next/image` з `fill`, `object-cover`, `rounded-card`, `aspect-4/5` на всіх ширинах), alt «Stylised portrait of Taisiia Perekos».
4. Три факти (`border-t border-line py-3`, підпис `text-caption text-ink-muted` над значенням `text-body`): Directions — Web, Mobile; Experience — Design agency; Status — Open to full-time and freelance.

- **375:** одна колонка: підпис, портрет, абзац, факти один під одним.
- **768:** три колонки: портрет ліворуч (третина), справа підпис і абзац; факти нижче на всю ширину в три колонки (`gap-6`).
- **1024:** сітка на 12 колонок: портрет ліворуч на 5 колонок, на два рядки; справа 7 колонок: зверху підпис і абзац `text-lead`, знизу, біля нижнього краю портрета, три факти в ряд.
- **1440:** як на 1024 (контент обмежений `max-w-page`).

**Компоненти:** немає, текст на токенах.

## 5. Форма заявки — `contact`

**Зміст:** `section#contact` (`mt-section scroll-mt-8`), усередині `max-w-page`, `px-4 md:px-8`. Зовнішня панель: `bg-canvas border-4 border-accent rounded-card relative overflow-hidden p-6 md:p-8`, вміст по центру по горизонталі й вертикалі (`flex items-center justify-center`). На ній ілюстрація й одна скляна плашка.

Ілюстрація: повна фігура з першого екрана без обрізання (`hero-orbits.png`, власне прозоре поле навколо, тому краї м'які й градієнта не потрібно), декоративна (`alt=""`, `aria-hidden`), по центру панелі, вписана за висотою панелі з вільним полем (`object-contain`, `inset-6 md:inset-8`), лежить під плашкою. З 768; на 375 прихована.

Скло: одна плашка по центру, `max-w-content`, `bg-canvas/60 backdrop-blur-md rounded-card p-6`, без обводки, шаром вище ілюстрації. Текст на ній `text-ink` (`ink-muted` на розмитій фігурі читається гірше).

Зверху вниз у плашці: `h2` «03 — Contact» (`text-caption`, великими літерами, «03» у тонкій рамці `border border-ink`), заголовок «Looking for a designer?» (`text-heading font-normal`), підзаголовок «Tell me about your project, freelance task or vacancy.», форма (`ContactForm` без власної карточки). Усередині форми: контейнер `role="status"` (є завжди), зведення помилок, форма (`noValidate`): Name (`autocomplete="name"`), Email (`type="email"`, `autocomplete="email"`), Message (багаторядкове, підказка «Up to 1000 characters»), кнопка «Send Request» (`primary`). Поля — `FormField` на `surface` з межею `line`. Праворуч від кнопки на одному рівні (flex-wrap, `items-center`, `justify-between`: кнопка зліва, блок притиснутий до правого краю форми, тож його правий край збігається з правим краєм поля Message, а текст у блоці вирівняний по лівому краю; на 375 блок переноситься під кнопку і стоїть по лівому краю) два рядки `text-caption text-ink`: «Prefer email?» з `TextLink` (`mailto`, не зовнішнє) на perekos98@gmail.com і «I reply within one working day.», без лінії над ними.

**Перевірка (Server Action `submitContact`, `src/app/actions/contact.ts`; тексти й правила в `src/lib/contact-form.ts`):** пробіли на початку й у кінці ігноруються; ім'я не порожнє; пошта не порожня й у форматі name@example.com; повідомлення не порожнє й не довше за 1000 символів. Помилки під час друку не показуються.
- Після натискання: над формою зведення «Check the form» (`tabIndex={-1}`, фокус переходить на нього), кожна помилка в ньому — посилання на своє поле; біля поля той самий текст, `aria-invalid`, `aria-describedby` і прихований префікс «Error:» (усе це вже робить `FormField`). Введене не стирається: сервер повертає значення, вони підставляються через `defaultValue`.
- Надсилання: кнопка показує «Sending…» і працює через проп `loading` у `Button` (нативний `disabled`, `aria-busy`, вигляд як у вимкненої); повторне надсилання скасовується також перевіркою в `onSubmit`.
- Успіх: форма зникає, у контейнері `role="status"` текст «Thank you! Your request has been sent. I'll reply within one working day.»
- Збій (також якщо виклик серверної функції впав): форма лишається з введеним, над нею текст «Your request was not sent. Try again or email me at perekos98@gmail.com».
- Захист від ботів: приховане поле-пастка `ref_code` (`sr-only`, `aria-hidden`, `tabIndex={-1}`, `autocomplete="off"`, мітка «Do not fill in this field»). Якщо воно заповнене, сервер відповідає як на успіх і нічого не робить.
- Надсилання: після перевірки й honeypot сервер надсилає лист через Resend (від «Портфоліо <onboarding@resend.dev>», на пошту власниці, `replyTo` — пошта відвідувача, тема «Заявка з сайту від [ім'я]», звичайний текст з іменем, поштою й повідомленням). Ключ береться зі змінної `RESEND_API_KEY`. Якщо ключа немає, виняток або Resend повернув `error`, успіх не показується: статус `failed`, форма лишається з введеним, над нею текст збою; помилка пишеться в `console.error` на сервері без ключа.

- **375:** плашка на всю ширину панелі; ілюстрації немає.
- **768:** плашка по центру, `max-w-content`; ілюстрація трохи ширша за плашку, чітка по її краях і розмита крізь скло в центрі.
- **1024:** як на 768, ілюстрація більша разом із висотою панелі.
- **1440:** як на 1024 (панель обмежена `max-w-page`).

**Компоненти:** `FormField` (Name — `text`, Email — `email`, Message — `multiline`), `Button`, `TextLink` (запасна пошта).

## 6. Футер — `footer`

**Зміст:** `footer#footer` (`mt-section bg-accent text-canvas`): смуга кольору Skills на всю ширину сторінки, усередині `max-w-page`, `px-4 md:px-8`. На смузі лише `text-canvas` і `text-accent-soft`. Зверху `LabelList inverse` з тими самими мітками, що на першому екрані (Websites, Web services, Mobile apps) з відступом зверху від краю смуги; під ним лінія `border-t border-canvas`, `py-6 md:py-8`.

Нижня частина:
- Ліворуч: логотип «.perekos T.» (веде на `#top`, без `tracking-logo`) і під ним «© 2026 Taisiia Perekos» (`text-caption text-canvas`); логотип `text-canvas`, hover `accent-soft`, фокус `outline-canvas`.
- Праворуч дві групи з малим заголовком (`text-caption`, великі літери, `text-canvas`; ієрархія лише розміром і регістром): Navigate (`nav aria-label="Footer"`): Skills → `#skills`, About → `#about`, Contact → `#contact`; Contact: Email (`mailto:perekos98@gmail.com`, звичайне), Behance https://www.behance.net/81eaad19 і LinkedIn https://www.linkedin.com/in/taya-perekos/ (зовнішні: стрілка ↗, нова вкладка). Усі посилання `TextLink inverse`.
- У кінці правої частини «Back to top ↑» → `#top`.

- **375:** одна колонка: мітки, логотип із роком, групи одна під одною, «Back to top».
- **768:** логотип ліворуч, дві групи поруч праворуч.
- **1024:** як на 768, групи притиснуті до правого краю контенту.
- **1440:** як на 1024 (контент обмежений `max-w-page`).

**Компоненти:** `LabelList` (`inverse`), `TextLink` (`inverse`).

## Що додати в систему

- **Токен розкладки `max-w-content` (40rem)** — лише для сторінок: абзац «Про мене» і форма на 768.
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

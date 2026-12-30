# Опис головної сторінки

Мова сайту англійська; українська й іспанська версії з'являться пізніше. Ширини: 375, 768, 1024, 1440 px.
Між «Навичками» й «Про мене» стоїть блок «Selected works» (`section#works`): мітка «02 — Selected works» у стилі мітки «About» і лише обкладинки трьох перших (за полем order) опублікованих кейсів, рамки 16:10 з `rounded-card`, без текстів і кнопки. Уся обкладинка — посилання на кейс (доступна назва — назва кейсу), зліва внизу тонка стрілка ↗ (`text-canvas`, на spikup `text-ink`; список у `WorkCards`), при наведенні й фокусі картинка збільшується, стрілка зсувається вгору-вправо. До 1024 обкладинки одна під одною, від 1024 три в ряд. Блока «Як я працюю» поки немає.

Посилання на сторінці: якорі на секції головної, `/about` і `/contact` (обидві сторінки існують), `mailto` або зовнішні адреси. Посилань на неіснуючі сторінки немає.

Навігація (`nav`) і футер (`footer`) спільні для всіх сторінок і описані в [layout.md](layout.md).

## 2. Перший екран — `hero`

**Зміст:** як зараз у `page.tsx`: абзац «I design intuitive websites and mobile experiences that connect user needs with business goals.», мітки WEBSITES · WEB SERVICES · MOBILE APPS, заголовок «WEB & MOBILE UI/UX DESIGNER.», фігура з орбітами. Дві кнопки в ряд праворуч унизу, звичайної ширини, обидві справжні посилання (`Button` з `href`, `next/link`): «About Me» (`primary`, `/#about`) і «Contact Me» (`soft`, `/#contact`); на 375 так само в ряд, переносяться, якщо не вміщаються.

- **375:** як зараз: текст, під ним обрізана фігура на всю ширину, далі заголовок і дві кнопки.
- **768:** фігура праворуч біля краю екрана, на `top-6` нижче шапки (під шапку не заходить).
- **1024:** як зараз: вміст по центру екрана по вертикалі, кнопки на нижній лінії заголовка.
- **1440:** як зараз, заголовок `text-display`.

**Анімація фігури:** фігура повільно крутиться по колу навколо свого центра: один оберт за 30 секунд, рівномірно й безперервно (токен `animate-turn`, лише CSS). На 375 так само крутиться обрізана копія `hero-orbits-cropped.png`. При `prefers-reduced-motion` фігура стоїть нерухомо (`motion-safe:`). Під час обертання фігура не заходить на текст і кнопки та не дає горизонтальної прокрутки.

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

**Відступ від першого екрана:** `mt-rhythm` (64px) на всіх ширинах. Візуально до кнопки «Contact Me» ще додається нижній відступ першого екрана (`pb-4`, з 768 `pb-8`) у `HeroSection`; він лишається, щоб кнопка не стояла впритул до краю першого екрана.

**Ритм секцій:** між «Skills», «Selected works», «About» і «Contact» `mt-rhythm` (64px), від 1024 `lg:mt-rhythm-wide` (112px).

**Компоненти:** немає, розмітка на токенах.

## 4. Про мене — `about`

**Зміст:** смуга `bg-accent` на всю ширину екрана з прямими зовнішніми кутами (`p-2` на самій `section`), усередині біла картка `bg-canvas rounded-tile` (як на `/contact`), `py-8`, з lg `py-12` (48px). `mt-rhythm scroll-mt-8 lg:mt-rhythm-wide`. Внутрішній блок повертає 8px смуги (`-mx-2`), тож мітка, текст і кнопка стоять у тій самій сітці, що й обкладинки «Selected works» (`max-w-page`, `px-4 md:px-8`).

1. `h2` «03 — About»: `text-caption`, великими літерами, `text-ink-muted`, «03» у тонкій рамці `border border-ink-muted`, слово «About» `text-accent`.
2. Абзац: «I'm a Web & Mobile UI/UX designer. I design websites and mobile apps with a logical structure, so people can find what they are looking for. I came to design from visual merchandising and worked at a design agency.» Фрази «Web & Mobile UI/UX designer», «logical structure», «visual merchandising» — `text-accent`, жирність та сама. До lg `text-body`, по лівому краю; з lg `text-about font-light text-pretty` (28px, інтервал 1.5), `lg:w-3/4` (близько 900px на широкому екрані), `text-justify`, без переносів слів.
3. `Button` `primary` «More about me» з тонкою стрілкою ↗ (`ArrowUpRight`) на `/about`. До lg під текстом, з lg біля правого краю на рівні останнього рядка.

**Компоненти:** `Button`.

## 5. Форма заявки — `contact`

**Зміст:** `section#contact` (`mt-rhythm scroll-mt-8 lg:mt-rhythm-wide`, `overflow-hidden`), зовнішньої панелі й обводки немає. По центру матова плашка `max-w-content` (640px), `bg-surface/60 backdrop-blur-md rounded-card p-6 md:p-8`, без обводки.

Ілюстрація: `hero-orbits.png` за плашкою, декоративна (`alt=""`, `aria-hidden`), нерухома й без анімації появи. Ширша за плашку: `w-3/2` на 768, `lg:w-5/4`, не більше `max-w-page`; помітно виступає з обох боків, крізь скло видно розмитою. Секція обрізає прозоре поле картинки, горизонтальної прокрутки немає. До 768 фігура стоїть зверху по центру, близько 90% ширини екрана (картинка `w-5/4`, `-translate-y-1/6` прибирає прозоре поле зверху), і виглядає над плашкою приблизно на 100px (`pt-26`).

Зверху вниз у плашці: `h2` «04 — Contact» (`text-caption`, великими літерами, «04» у тонкій рамці `border border-ink`), заголовок «Looking for a designer?» (`text-heading font-normal`), підзаголовок «Tell me about your project, freelance task or vacancy.», форма (`ContactForm` без власної карточки). Усередині форми: контейнер `role="status"` (є завжди), зведення помилок, форма (`noValidate`): Name (`autocomplete="name"`), Email (`type="email"`, `autocomplete="email"`), Message (багаторядкове, підказка «Up to 1000 characters»), кнопка «Send Request» (`primary`). Поля на головній білі (`fieldTone="canvas"` у `ContactForm`, `tone` у `FormField`); на `/contact` лишаються на `surface`. Праворуч від кнопки (flex-wrap, `justify-between`; на 375 під кнопкою) два рядки `text-caption text-ink`: «Prefer email?» з `TextLink` (`mailto`) на perekos98@gmail.com і «I reply within one working day.».

**Під формою:** у плашці після `ContactForm` (на `/contact` цього немає) рядок із лінією зверху (`border-t border-line pt-6`): «Other ways to get in touch» і `TextLink` «Contact page» з тонкою стрілкою ↗ на `/contact`, без обводки. З 768 в один ряд, на 375 одне під одним.

**Перевірка (Server Action `submitContact`, `src/app/actions/contact.ts`; тексти й правила в `src/lib/contact-form.ts`):** пробіли на початку й у кінці ігноруються; ім'я не порожнє; пошта не порожня й у форматі name@example.com; повідомлення не порожнє й не довше за 1000 символів. Помилки під час друку не показуються.
- Після натискання: над формою зведення «Check the form» (`tabIndex={-1}`, фокус переходить на нього), кожна помилка в ньому — посилання на своє поле; біля поля той самий текст, `aria-invalid`, `aria-describedby` і прихований префікс «Error:» (усе це вже робить `FormField`). Введене не стирається: сервер повертає значення, вони підставляються через `defaultValue`.
- Надсилання: кнопка показує «Sending…» і працює через проп `loading` у `Button` (нативний `disabled`, `aria-busy`, вигляд як у вимкненої); повторне надсилання скасовується також перевіркою в `onSubmit`.
- Успіх: форма зникає, у контейнері `role="status"` текст «Thank you! Your request has been sent. I'll reply within one working day.»
- Збій (також якщо виклик серверної функції впав): форма лишається з введеним, над нею текст «Your request was not sent. Try again or email me at perekos98@gmail.com».
- Захист від ботів: приховане поле-пастка `ref_code` (`sr-only`, `aria-hidden`, `tabIndex={-1}`, `autocomplete="off"`, мітка «Do not fill in this field»). Якщо воно заповнене, сервер відповідає як на успіх і нічого не робить.
- Надсилання: після перевірки й honeypot сервер надсилає лист через Resend (від «Портфоліо <onboarding@resend.dev>», на пошту власниці, `replyTo` — пошта відвідувача, тема «Заявка з сайту від [ім'я]», звичайний текст з іменем, поштою й повідомленням). Ключ береться зі змінної `RESEND_API_KEY`. Якщо ключа немає, виняток або Resend повернув `error`, успіх не показується: статус `failed`, форма лишається з введеним, над нею текст збою; помилка пишеться в `console.error` на сервері без ключа.

- **375:** плашка на ширину контенту; фігура за нею зверху, видна над плашкою.
- **768:** плашка по центру; кільця фігури виходять за неї до країв екрана.
- **1024, 1440:** як на 768.

**Компоненти:** `FormField` (Name — `text`, Email — `email`, Message — `multiline`), `Button`, `TextLink` (запасна пошта й «Contact page»).

## Що додати в систему

- **Токен розкладки `max-w-content` (40rem)** — лише для сторінок: абзац «Про мене» і форма на 768.
- **`FormField`** — багаторядковий варіант і проп підказки під полем; оновити історію й docs. На кроці форми.

## Зроблено в каркасі сторінки

- Кожна секція — компонент у `src/components/sections/` з id з опису; нові секції поки лише із заголовком.
- Перший екран: дві кнопки-посилання: «About Me» (`primary`, `/#about`) і «Contact Me» (`soft`, `/#contact`).
- Токен `max-w-content` додано в `@theme`, CLAUDE.md і `Foundations/Tokens`.

## Зроблено в секції «Навички»

- Секцію перероблено на смугу `accent` на всю ширину: підпис, маніфест, напрямки й інструменти. Групи Tools/Focus і `LabelList` із секції прибрано.
- `page.tsx` не змінювався: `main` уже займає всю ширину, тож фон стоїть на `section`.
- Перевірено на 375, 768, 1024, 1440: горизонтальної прокрутки немає, нічого не налазить.

## Зроблено в секціях «Про мене» і «Заявка» (оновлення)

- «Про мене»: смуга `accent` з білою карткою, великий абзац із трьома акцентними фразами, кнопка `primary` «More about me ↗».
- «Заявка»: без зовнішньої панелі; матова плашка на `surface`, нерухома фігура за нею, білі поля, «Contact page ↗» текстовим посиланням.
- `/contact` не змінювалась.

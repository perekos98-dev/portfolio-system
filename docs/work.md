# Роботи: `/work` і `/work/[slug]`

Дані з Keystatic (колекція `work`) читає `src/lib/work.ts`. Чернетки відсіюються там же: їх немає в списках і `generateStaticParams`, а пряма адреса показує «Page not found». Порядок: поле `order`. Інтерфейс англійською, тексти кейсів як в адмінці.

## `/work`
Підпис «Selected cases», заголовок «Works», сітка `WorkCards`: 1 колонка, від 768 дві.

Картка (вся є посиланням): обкладинка `aspect-card`, назва й рік, роль, короткий опис, теги.

## `/work/[slug]`
«← All works», назва, рядок Role / Year / Tags, обкладинка на ширину контенту, текст колонкою `max-w-content`, картинки з тексту до `max-w-compact` без обрізання (справжні розміри з `image-size`), «More works» (решта опублікованих) і «← All works».

Компоненти: `TextLink`, `Button`; секції `WorkCards`, `CaseContent`, `SelectedWorksSection`.

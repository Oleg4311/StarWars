# Star Wars: каталог персонажей

Учебный фронтенд-проект, март 2023 (по датам коммитов): список персонажей вселенной Star Wars из открытого API [SWAPI](https://swapi.dev/). Автор: Олег ([Oleg4311](https://github.com/Oleg4311)), full-stack разработчик.

## Что умеет

- главная страница и переход к списку персонажей;
- карточки по 10 на странице с постраничной навигацией;
- фильтр по цвету глаз;
- окно с подробностями о персонаже;
- индикатор загрузки и страница ошибки, если API не ответил.

## Стек

React 18, Redux Toolkit (store) с самописными редьюсерами и thunk, React Router 6, React-Bootstrap, MUI, CSS Modules, Create React App; тесты: Jest, React Testing Library.

## Запуск

Нужен Node.js 18 или новее.

```bash
npm ci
npm start                          # http://localhost:3000
npm test -- --watchAll=false       # тесты
npm run build                      # сборка в build/
```

## Ограничения

- Данные берутся из стороннего сервиса `swapi.dev`; без него список не откроется.
- Фильтр действует только на текущую страницу, а не на весь каталог.
- Портретов персонажей нет: прежний сайт с картинками теперь перенаправляет на посторонний домен, поэтому вместо фото показываются инициалы. Иллюстрация на главной тоже убрана (её хостинг не отвечает).
- Вёрстка с абсолютным позиционированием рассчитана на широкий экран, на телефоне элементы съезжают.
- Адреса `/units` и `/error` работают на сервере разработки; для статического хостинга нужен fallback на `index.html`.
- GitHub Pages этого репозитория показывает только README: собранное приложение там не опубликовано.
- Create React App больше не развивается, зависимости не обновлялись.

## Доработки (2026, с помощью Claude Code)

Убраны ссылки на перехваченный и недоступные хосты картинок, добавлена обработка ошибочного ответа API (раньше мелькала страница 404 до загрузки), исправлено предупреждение React в модальном окне, удалены неиспользуемые файлы, добавлены тесты и CI. Состояние до доработок отмечено тегом `original`.

## English

A 2023 learning project: a Star Wars character catalogue built with React and Redux on top of the public SWAPI. It has pagination, an eye-colour filter (current page only) and a details modal. Run `npm ci && npm start`. Character portraits were removed because the original image host now redirects to an unrelated domain. GitHub Pages renders this README only; the app is not deployed. Post-2023 fixes, tests and CI were made with Claude Code.

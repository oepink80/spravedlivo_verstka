# spravedlivo_verstka

Статическая вёрстка сайта «Центр защиты прав граждан».

## Стек

Gulp 5 · Pug · SCSS (dart-sass) · esbuild · Swiper · BrowserSync · Stylelint / ESLint / Prettier

## Команды

```bash
npm install
npm run dev     # сборка + dev-сервер с автоперезагрузкой на http://localhost:3000
npm run build   # прод-сборка в dist/ (NODE_ENV=production — минификация)
npm run lint    # stylelint + eslint
npm run format  # prettier
```

## Структура

```
src/
  pug/
    pages/     # точки входа, один .pug = одна страница в dist/
    layouts/   # base.pug: общий каркас, блоки vars и content
    blocks/    # секции страницы (header, hero, victories, …)
  scss/
    base/      # переменные, миксины, ресет, общие классы (.container, .button)
    blocks/    # стили секций, БЭМ, один файл = один блок
  js/
    modules/   # sliders.js и т.п.
    main.js    # точка входа, бандлится esbuild'ом
  img/         # растр и готовые svg → dist/img
  icons/       # svg для спрайта → dist/img/sprite.svg
  fonts/       # woff2/ttf → dist/fonts
```

Адаптив mobile-first не используется: базовые стили — десктоп, брейкпоинты через
`@include respond-to('md')` (1280 / 1024 / 768 / 375, см. `$breakpoints`).

## Что нужно от макета

Сейчас в вёрстке заглушки: тексты сняты со скриншота, картинок в `src/img/` нет.
Для доведения до пиксель-перфекта нужны экспорты секций в полном разрешении,
ассеты (логотип, иконки, фото, шрифты) и точные цвета/размеры из Figma.

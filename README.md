# Командировки

Интерактивный прототип сервиса командировок: автоматический подбор с рулеткой, самостоятельный выбор перелёта и проживания, списки вариантов и карта отелей. Интерфейс разработан по макету Figma.

## Локальный запуск

Нужен Node.js 22 или новее.

```bash
npm ci
npm run dev
```

```bash
npm run build
```

Результат сборки находится в `dist/`. Относительные пути поддерживают размещение в подпапке GitHub Pages.

## Публикация и обновления

В **Settings → Pages → Build and deployment → Source** выберите **GitHub Actions**. Workflow `.github/workflows/deploy.yml` собирает и публикует приложение при каждом обновлении ветки `main`. Результат и журнал публикации доступны во вкладке Actions.

```bash
git add .
git commit -m "Update trip interface"
git push origin main
```

Адрес после успешной публикации: https://elle93elle.github.io/komandirovka/

## Состав проекта

- `TripScreen.tsx` — форма поездки и автоматический подбор.
- `ManualBooking.tsx` — самостоятельная сборка.
- `AllVariants.tsx`, `FlightSearch.tsx`, `HotelSearch.tsx`, `HotelResults.tsx` — экраны выбора.
- `ReelMotion.tsx`, `spinSound.ts`, `spinTiming.ts` — синхронизация рулетки и звука.
- `DesignScrollbar.tsx` — полосы прокрутки по макету.
- `public/assets`, `public/fonts` — изображения, иконки и шрифты.

Это демонстрационный интерфейс: бронирование, реальные тарифы, отправка заявок и интеграции с поставщиками не подключены. Данные и расположение плашек карты используются для демонстрации дизайна. Новая расширенная страница отеля пока не добавлена.

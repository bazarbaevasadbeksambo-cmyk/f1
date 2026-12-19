# F1 Championship Standings (2026 / 2027)

## Быстрый старт

```bash
npm install
npm run dev
```

## Что внутри
- `schema.sql` — SQL-схема таблиц `drivers` и `standings` + `INSERT` для сезонов 2026 и 2027 (20 пилотов).
- `src/data/f1Data.js` — данные для фронтенда и логика пересчёта позиций.
- `src/components/` — `Header`, `StandingsTable`, `AddRaceModal`, `ResetConfirmModal`.
- `src/App.jsx` — логика переключения сезонов, сортировки, поиска и сохранения сезона 2027 в `localStorage`.

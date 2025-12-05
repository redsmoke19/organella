# Изменения в дашборде Organella

## Что было изменено

### 1. **MetricCard → MetricArea**

- **Было**: Карточки с фоном и padding
- **Стало**: Простые кликабельные области с border
- **Файл**: `src/components/dashboard/MetricArea.astro`
- **Особенности**:
  - Тег `<a>` вместо `<div>` для кликабельности
  - Атрибут `href` для ссылок (#operations, #driver-behavior, #fleet, #wellness)
  - Hover эффекты: поднятие на 0.2rem, увеличение прозрачности border
  - Цветовые схемы: cyan, yellow, red

### 2. **MoleculeVisualization → MoleculeBackground**

- **Было**: SVG с анимированными молекулами
- **Стало**: Фоновые изображения из Figma
- **Файл**: `src/components/dashboard/MoleculeBackground.astro`
- **Особенности**:
  - Использует изображения из `localhost:3845/assets/`
  - Две фоновые картинки с `mix-blend-mode: screen`
  - Центральная оценка "91 +6" поверх фона
  - Анимация `float-slow` для плавного движения
  - `pointer-events: none` на фоне, `pointer-events: auto` на оценке

### 3. **PerformanceChart → PerformanceChartSVG**

- **Было**: HTML div бары с градиентами
- **Стало**: SVG графики из Figma
- **Файл**: `src/components/dashboard/PerformanceChartSVG.astro`
- **Особенности**:
  - SVG path для каждого дня с волнистыми линиями
  - Градиенты для каждого цвета (cyan, yellow, red)
  - Hover эффекты на каждом баре
  - Цветовые значения под графиком с text-shadow
  - Метки "14 days ago" и "Today"

## Структура файлов

```
src/components/dashboard/
├── DashboardHeader.astro       # Шапка (без изменений)
├── MetricArea.astro            # ✅ НОВЫЙ - кликабельные области
├── MoleculeBackground.astro    # ✅ НОВЫЙ - фон с молекулами
├── PerformanceChartSVG.astro   # ✅ НОВЫЙ - SVG график
├── ChatPanel.astro             # Чат (без изменений)
└── DriversTable.astro          # Таблица (закомментирована)
```

## Удаленные файлы

- ❌ `MetricCard.astro` - заменен на `MetricArea.astro`
- ❌ `MoleculeVisualization.astro` - заменен на `MoleculeBackground.astro`
- ❌ `PerformanceChart.astro` - заменен на `PerformanceChartSVG.astro`

## Изображения из Figma

### Фоновые изображения молекул:

- `http://localhost:3845/assets/06e3ed394f650466b2e0301ffa999b85a2d7a2b4.png`
- `http://localhost:3845/assets/8f9686c18063a74c21b2ed096687b135e0e3b8a9.png`

### SVG векторы для графика:

- Используются SVG path с градиентами
- Генерируются динамически в компоненте

## Интерактивность

### MetricArea (кликабельные области):

```typescript
// src/scripts/modules/init-dashboard.ts
function initMetricCards() {
  const areas = document.querySelectorAll('.metric-area')

  areas.forEach((area) => {
    area.addEventListener('click', (e) => {
      const href = area.getAttribute('href')
      console.log('Metric area clicked:', href)
    })
  })
}
```

### Ссылки:

- Operations Health: `#operations`
- Driver Behavior: `#driver-behavior`
- Fleet Health: `#fleet`
- Driver Wellness: `#wellness`

## Размеры (10px = 1rem)

### MetricArea:

- Padding: `0.8rem` (8px)
- Border: `1px solid rgba(255, 255, 255, 0.2)`
- Border radius: `0.8rem` (8px)
- Title: `1.3rem` (13px)
- Description: `1.2rem` (12px)
- Value: `3.6rem` (36px)
- Change: `1.6rem` (16px)

### MoleculeBackground:

- Container: `80.7rem × 68.9079rem`
- Score value: `6.5392rem` (65.392px)
- Score change: `1.6rem` (16px)

### PerformanceChartSVG:

- Bar width: `6rem` (60px)
- Bar heights: `1.6rem` - `4rem` (16px - 40px)
- Values: `1.2rem` (12px)
- Labels: `1rem` (10px)

## Цветовая схема

### Cyan (Operations Health, Driver Wellness):

- Primary: `#34ead5`
- Text shadow: `0 0 0.8163rem rgba(0, 255, 225, 0.3)`

### Yellow (Driver Behavior):

- Primary: `#dac64f`
- Text shadow: `0 0 0.8163rem rgba(255, 238, 111, 0.3)`

### Red (Fleet Health):

- Primary: `#e6617e`
- Text shadow: `0 0 0.8163rem rgba(242, 103, 133, 0.5)`

## Как запустить

```bash
npm run dev
```

Откройте `http://localhost:4321` в браузере.

## Примечания

1. **Изображения из Figma**: Убедитесь, что Figma Desktop запущен и изображения доступны на `localhost:3845`
2. **SVG графики**: Используют динамические градиенты и path для волнистых линий
3. **Кликабельность**: Все области метрик теперь являются ссылками `<a href="#">`
4. **DriversTable**: Закомментирована в `index.astro` (строка 79)

/**
 * Инициализация интерактивности дашборда
 */

export function initDashboard() {
  // Инициализация после загрузки DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
  } else {
    init()
  }
}

function init() {
  initPeriodSelector()
  initChatInput()
  initMetricCards()
  initChartBars()
}

/**
 * Инициализация селектора периода
 */
function initPeriodSelector() {
  const selector = document.querySelector('.period-selector')
  if (!selector) return

  selector.addEventListener('click', () => {
    // Здесь можно добавить логику открытия dropdown
    console.log('Period selector clicked')
  })
}

/**
 * Инициализация поля ввода чата
 */
function initChatInput() {
  const inputButton = document.querySelector('.input-button')
  if (!inputButton) return

  inputButton.addEventListener('click', () => {
    // Здесь можно добавить логику открытия модального окна для ввода вопроса
    console.log('Ask a question clicked')
  })
}

/**
 * Инициализация hover эффектов на областях метрик
 */
function initMetricCards() {
  const areas = document.querySelectorAll('.metric-area')

  areas.forEach((area) => {
    area.addEventListener('mouseenter', () => {
      area.classList.add('metric-area--hover')
    })

    area.addEventListener('mouseleave', () => {
      area.classList.remove('metric-area--hover')
    })

    area.addEventListener('click', (e) => {
      const href = area.getAttribute('href')
      console.log('Metric area clicked:', href)
      // Можно добавить дополнительную логику перед переходом
    })
  })
}

/**
 * Инициализация интерактивности графика
 */
function initChartBars() {
  const bars = document.querySelectorAll('.bar')

  bars.forEach((bar, index) => {
    bar.addEventListener('mouseenter', () => {
      const value = bar.getAttribute('data-value')
      // Можно добавить tooltip с подробной информацией
      console.log(`Day ${index + 1}: ${value}`)
    })

    bar.addEventListener('click', () => {
      const value = bar.getAttribute('data-value')
      console.log(`Clicked day ${index + 1}: ${value}`)
    })
  })
}

// Автоматическая инициализация
initDashboard()

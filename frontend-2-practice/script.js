// JavaScript для страницы выбора даты и времени.
//
// ЗАДАНИЕ
// ========
// Оживить свою свёрстанную страницу. Скорее всего на ней будет работать:
//   1. При открытии страницы выбрать день по умолчанию.
//   2. По клику на день — день становится выбранным,
//      слоты обновляются.
//   3. По клику на слот — время становится выбранным,
//      попадает в нижнюю панель.
//   4. Стрелки «‹» и «›» листают месяцы.
//   5. Дни раньше «сегодня» нельзя выбрать.
//   6. Нижняя панель обновляется при выборе дня и времени.
//
// ГДЕ ЖИВУТ ДАННЫЕ
// ----------------
// Слотов пока нет с сервера. Захардкодьте массив в этом файле.
// Формат слота: { time: "10:00", available: true }.
// «Сегодня» можно взять из new Date() или захардкодить —
// как удобнее для проверки.
//
// СТРУКТУРА КОДА
// --------------
// Разделите код на смысловые части комментариями:
//   1. Данные (слоты, «сегодня»).
//   2. Состояние (месяц, день, время, слоты).
//   3. Чистые функции (для работы с датами).
//   4. Отрисовка и обработчики.
//   5. Инициализация.
//
// ЧИСТЫЕ ФУНКЦИИ
// --------------
// Если понадобится строить сетку календаря — вот функция,
// которую можно использовать. Она не зависит от DOM,
// просто принимает год и месяц и возвращает массив недель.
//
// function buildCalendarGrid(year, month) {
//   const firstDay = new Date(year, month, 1);
//   const lastDay = new Date(year, month + 1, 0);
//   const daysInMonth = lastDay.getDate();
//   const startDayOfWeek = firstDay.getDay();
//   const offset = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
//   const prevMonthLastDay = new Date(year, month, 0).getDate();
//
//   const cells = [];
//
//   for (let i = offset - 1; i >= 0; i--) {
//     cells.push({ day: prevMonthLastDay - i, otherMonth: true });
//   }
//   for (let d = 1; d <= daysInMonth; d++) {
//     cells.push({ day: d, otherMonth: false });
//   }
//   const totalCells = Math.ceil(cells.length / 7) * 7;
//   let nextDay = 1;
//   while (cells.length < totalCells) {
//     cells.push({ day: nextDay, otherMonth: true });
//     nextDay++;
//   }
//
//   const weeks = [];
//   for (let i = 0; i < cells.length; i += 7) {
//     weeks.push(cells.slice(i, i + 7));
//   }
//   return weeks;
// }

// Начните писать код здесь.

const now = new Date();
const SERVER_DATA = {
  today: {
    day: now.getDate(),
    month: now.getMonth(),
    year: now.getFullYear(),
  },
};

const SLOTS_EVEN_DAY = [
  { time: "10:00", available: true },
  { time: "11:00", available: true },
  { time: "12:00", available: false },
  { time: "13:00", available: true },
  { time: "14:00", available: true },
  { time: "15:00", available: false },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
  { time: "18:00", available: true },
];

const SLOTS_ODD_DAY = [
  { time: "10:00", available: true },
  { time: "11:00", available: false },
  { time: "12:00", available: true },
  { time: "13:00", available: false },
  { time: "14:00", available: true },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
  { time: "18:00", available: false },
];

const BOOKING_STATE = {
  currentMonth: now.getMonth(),
  currentYear: now.getFullYear(),
  selectedDay: now.getDate(),
  selectedTime: null,
  slots: [],
};

const MONTHS_NOMINATIVE = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

const MONTHS_GENITIVE = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря",
];

const DAYS_OF_WEEK = [
  "Воскресенье", "Понедельник", "Вторник", "Среда",
  "Четверг", "Пятница", "Суббота",
];

function compareDates(date1, date2) {
  const d1 = new Date(date1.year, date1.month, date1.day);
  const d2 = new Date(date2.year, date2.month, date2.day);
  if (d1 < d2) return -1;
  if (d1 > d2) return 1;
  return 0;
}

function isDateSelectable(day, month, year) {
  const today = SERVER_DATA.today;
  return compareDates({ day: day, month: month, year: year }, today) >= 0;
}

function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDayOfWeek = firstDay.getDay();
  const offset = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
  const prevMonthLastDay = new Date(year, month, 0).getDate();

  const cells = [];

  for (let i = offset - 1; i >= 0; i--) {
    cells.push({ day: prevMonthLastDay - i, otherMonth: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, otherMonth: false });
  }
  const totalCells = Math.ceil(cells.length / 7) * 7;
  let nextDay = 1;
  while (cells.length < totalCells) {
    cells.push({ day: nextDay, otherMonth: true });
    nextDay++;
  }

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

function getSlotsForDay(day) {
  return day % 2 === 0 ? SLOTS_EVEN_DAY : SLOTS_ODD_DAY;
}

function renderCalendar() {
  const monthYearEl = document.querySelector(".month");
  const calendarGrid = document.querySelector(".days-grid");

  const year = BOOKING_STATE.currentYear;
  const month = BOOKING_STATE.currentMonth;
  const today = SERVER_DATA.today;

  monthYearEl.textContent = MONTHS_NOMINATIVE[month] + " " + year;

  const weeks = buildCalendarGrid(year, month);

  let html = "";
  weeks.forEach(function (week) {
    html += '<div class="week-row">';
    week.forEach(function (cell) {
      let classes = "day";

      if (cell.otherMonth) {
        classes += " muted";
      } else {
        const isToday =
          cell.day === today.day &&
          month === today.month &&
          year === today.year;
        if (isToday) classes += " today";

        const isSelected =
          cell.day === BOOKING_STATE.selectedDay &&
          month === BOOKING_STATE.currentMonth;
        if (isSelected) classes += " selected";

        if (!isDateSelectable(cell.day, month, year)) classes += " disabled";
      }

      html +=
        '<span class="' + classes + '" data-day="' + cell.day + '">' +
        cell.day +
        "</span>";
    });
    html += "</div>";
  });

  calendarGrid.innerHTML = html;

  const dayCells = calendarGrid.querySelectorAll(
    ".day:not(.muted):not(.disabled)"
  );
  dayCells.forEach(function (cell) {
    cell.addEventListener("click", onDayClick);
  });
}

function onDayClick(event) {
  const cell = event.currentTarget;
  const day = parseInt(cell.dataset.day, 10);

  BOOKING_STATE.selectedDay = day;
  BOOKING_STATE.selectedTime = null;
  BOOKING_STATE.slots = getSlotsForDay(day);

  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function renderTimeSlots() {
  const timeGrid = document.querySelector(".time-grid");
  const slots = BOOKING_STATE.slots;

  if (!slots || slots.length === 0) {
    timeGrid.innerHTML =
      '<div class="time-empty">В этот день нет доступного времени</div>';
    return;
  }

  let html = "";
  slots.forEach(function (slot) {
    let classes = "slot";
    if (!slot.available) classes += " busy";
    if (slot.available && slot.time === BOOKING_STATE.selectedTime) {
      classes += " selected";
    }
    html +=
      '<button class="' + classes + '" data-time="' + slot.time + '"' +
      (slot.available ? "" : " disabled") + ">" +
      slot.time +
      (slot.available ? "" : '<span class="slot-note">Занято</span>') +
      "</button>";
  });

  timeGrid.innerHTML = html;

  const slotButtons = timeGrid.querySelectorAll(".slot:not(.busy)");
  slotButtons.forEach(function (slot) {
    slot.addEventListener("click", onTimeSlotClick);
  });
}

function onTimeSlotClick(event) {
  const slot = event.currentTarget;
  BOOKING_STATE.selectedTime = slot.dataset.time;
  renderTimeSlots();
  updateBottomBar();
}

function updateBottomBar() {
  const valueEl = document.querySelector(".selected-info .value");

  const day = BOOKING_STATE.selectedDay;
  const month = BOOKING_STATE.currentMonth;
  const year = BOOKING_STATE.currentYear;

  const dateObj = new Date(year, month, day);
  const dayName = DAYS_OF_WEEK[dateObj.getDay()];
  const monthName = MONTHS_GENITIVE[month];

  const timePart = BOOKING_STATE.selectedTime
    ? BOOKING_STATE.selectedTime
    : "время не выбрано";

  valueEl.textContent =
    dayName + ", " + day + " " + monthName + " " + year + " • " + timePart;
}

function setupMonthNavigation() {
  const prevBtn = document.querySelector(".nav-prev");
  const nextBtn = document.querySelector(".nav-next");

  prevBtn.addEventListener("click", function () {
    BOOKING_STATE.currentMonth -= 1;
    if (BOOKING_STATE.currentMonth < 0) {
      BOOKING_STATE.currentMonth = 11;
      BOOKING_STATE.currentYear -= 1;
    }
    renderCalendar();
  });

  nextBtn.addEventListener("click", function () {
    BOOKING_STATE.currentMonth += 1;
    if (BOOKING_STATE.currentMonth > 11) {
      BOOKING_STATE.currentMonth = 0;
      BOOKING_STATE.currentYear += 1;
    }
    renderCalendar();
  });
}

function setupNextButton() {
  const nextBtn = document.querySelector(".next-btn");
  nextBtn.addEventListener("click", function () {
    if (!BOOKING_STATE.selectedTime) {
      alert("Пожалуйста, выберите время");
      return;
    }
    alert(
      "Запись: " +
        BOOKING_STATE.selectedDay + " " +
        MONTHS_GENITIVE[BOOKING_STATE.currentMonth] + " " +
        BOOKING_STATE.currentYear + " в " +
        BOOKING_STATE.selectedTime
    );
  });
}

function init() {
  BOOKING_STATE.currentMonth = SERVER_DATA.today.month;
  BOOKING_STATE.currentYear = SERVER_DATA.today.year;
  BOOKING_STATE.selectedDay = SERVER_DATA.today.day;
  BOOKING_STATE.slots = getSlotsForDay(SERVER_DATA.today.day);

  renderCalendar();
  renderTimeSlots();
  updateBottomBar();

  setupMonthNavigation();
  setupNextButton();
}

document.addEventListener("DOMContentLoaded", init);

const TODAY = { day: 8, month: 5, year: 2025 };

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

const SLOTS_EVEN_DAY = [
  { time: "10:00", available: true },
  { time: "11:00", available: false },
  { time: "12:00", available: true },
  { time: "13:00", available: true },
  { time: "14:00", available: false },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
  { time: "18:00", available: false },
];

const SLOTS_ODD_DAY = [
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

function getSlotsForDay(day) {
  return day % 2 === 0 ? SLOTS_EVEN_DAY : SLOTS_ODD_DAY;
}

function compareDates(date1, date2) {
  const d1 = new Date(date1.year, date1.month, date1.day);
  const d2 = new Date(date2.year, date2.month, date2.day);
  if (d1 < d2) return -1;
  if (d1 > d2) return 1;
  return 0;
}

function isDateSelectable(day, month, year, today) {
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

const state = {
  currentMonth: TODAY.month,
  currentYear: TODAY.year,
  selectedDay: TODAY.day,
  selectedTime: "14:00",
  slots: getSlotsForDay(TODAY.day),
};

const calendarGrid = document.querySelector(".days-grid");
const monthLabel = document.querySelector(".month");
const timeGrid = document.querySelector(".time-grid");
const bottomBarValue = document.querySelector(".selected-info .value");

function renderCalendar() {
  const weeks = buildCalendarGrid(state.currentYear, state.currentMonth);
  let html = "";

  weeks.forEach((week) => {
    html += '<div class="week-row">';
    week.forEach((cell) => {
      const selectable =
        !cell.otherMonth &&
        isDateSelectable(cell.day, state.currentMonth, state.currentYear, TODAY);
      const isToday =
        !cell.otherMonth &&
        cell.day === TODAY.day &&
        state.currentMonth === TODAY.month &&
        state.currentYear === TODAY.year;
      const isSelected = !cell.otherMonth && cell.day === state.selectedDay;

      let className = "day";
      if (cell.otherMonth || !selectable) className += " disabled";
      if (isToday) className += " today";
      if (isSelected) className += " selected";

      const disabledAttr = cell.otherMonth || !selectable ? " disabled" : "";

      html +=
        '<button type="button" class="' + className + '"' +
        ' data-day="' + cell.day + '"' +
        ' data-other="' + cell.otherMonth + '"' +
        disabledAttr + ">" + cell.day + "</button>";
    });
    html += "</div>";
  });

  calendarGrid.innerHTML = html;
  monthLabel.textContent =
    MONTHS_NOMINATIVE[state.currentMonth] + " " + state.currentYear;

  attachDayHandlers();
}

function renderTimeSlots() {
  let html = "";

  state.slots.forEach((slot) => {
    let className = "slot";
    if (!slot.available) className += " busy";
    if (slot.available && slot.time === state.selectedTime) {
      className += " selected";
    }

    html +=
      '<button type="button" class="' + className + '"' +
      ' data-time="' + slot.time + '"' +
      (slot.available ? "" : " disabled") + ">" +
      slot.time +
      (slot.available ? "" : '<span class="slot-note">Занято</span>') +
      "</button>";
  });

  timeGrid.innerHTML = html;
  attachSlotHandlers();
}

function updateBottomBar() {
  const dateObj = new Date(state.currentYear, state.currentMonth, state.selectedDay);
  const dayName = DAYS_OF_WEEK[dateObj.getDay()];
  const monthName = MONTHS_GENITIVE[state.currentMonth];
  const timePart = state.selectedTime || "время не выбрано";

  bottomBarValue.textContent =
    dayName + ", " + state.selectedDay + " " + monthName + " " +
    state.currentYear + " • " + timePart;
}

function onDayClick(event) {
  const button = event.currentTarget;
  if (button.dataset.other === "true") return;

  state.selectedDay = Number(button.dataset.day);
  state.selectedTime = null;
  state.slots = getSlotsForDay(state.selectedDay);

  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function onTimeSlotClick(event) {
  state.selectedTime = event.currentTarget.dataset.time;
  renderTimeSlots();
  updateBottomBar();
}

function attachDayHandlers() {
  calendarGrid.querySelectorAll(".day").forEach((button) => {
    button.addEventListener("click", onDayClick);
  });
}

function attachSlotHandlers() {
  timeGrid.querySelectorAll(".slot").forEach((button) => {
    button.addEventListener("click", onTimeSlotClick);
  });
}

function setupMonthNavigation() {
  document.querySelector(".nav-prev").addEventListener("click", () => {
    if (state.currentMonth === 0) {
      state.currentMonth = 11;
      state.currentYear -= 1;
    } else {
      state.currentMonth -= 1;
    }
    renderCalendar();
  });

  document.querySelector(".nav-next").addEventListener("click", () => {
    if (state.currentMonth === 11) {
      state.currentMonth = 0;
      state.currentYear += 1;
    } else {
      state.currentMonth += 1;
    }
    renderCalendar();
  });
}

function setupNextButton() {
  document.querySelector(".next-btn").addEventListener("click", () => {
    if (!state.selectedTime) {
      alert("Пожалуйста, выберите время");
      return;
    }
    const dayName = DAYS_OF_WEEK[
      new Date(state.currentYear, state.currentMonth, state.selectedDay).getDay()
    ];
    alert(
      "Запись: " + dayName + ", " + state.selectedDay + " " +
      MONTHS_GENITIVE[state.currentMonth] + " " + state.currentYear +
      " в " + state.selectedTime
    );
  });
}

function init() {
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
  setupMonthNavigation();
  setupNextButton();
}

const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.addEventListener("DOMContentLoaded", init);

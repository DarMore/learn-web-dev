// Открытие/закрытие мобильного меню
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Слоты по дням: чётные и нечётные дни заняты по-разному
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

const timeGrid = document.querySelector(".time-grid");
const selectedDayValue = document.querySelector(".selected-info .value");
const selectedDate = { day: 8, monthName: "июня", year: 2025, dayName: "Воскресенье" };
let selectedTime = "14:00";

function renderTimeText() {
  const timePart = selectedTime || "время не выбрано";
  selectedDayValue.textContent =
    selectedDate.dayName + ", " + selectedDate.day + " " +
    selectedDate.monthName + " " + selectedDate.year + " • " + timePart;
}

function renderSlots(day) {
  timeGrid.innerHTML = "";
  const slots = getSlotsForDay(day);
  slots.forEach((slot) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = slot.available ? "slot" : "slot busy";
    button.disabled = !slot.available;
    button.textContent = slot.time;
    if (!slot.available) {
      const note = document.createElement("span");
      note.className = "slot-note";
      note.textContent = "Занято";
      button.appendChild(note);
    }
    button.addEventListener("click", () => {
      selectedTime = slot.time;
      timeGrid.querySelectorAll(".slot.selected").forEach((el) => {
        el.classList.remove("selected");
      });
      button.classList.add("selected");
      renderTimeText();
    });
    timeGrid.appendChild(button);
  });
}

// Клик по дню
const dayButtons = document.querySelectorAll(".day");

dayButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const day = Number(button.dataset.day);
    document.querySelectorAll(".day.selected").forEach((el) => {
      el.classList.remove("selected");
    });
    button.classList.add("selected");
    selectedDate.day = day;
    selectedTime = null;
    renderSlots(day);
    renderTimeText();
  });
});

renderTimeText();

import { useState } from "react";
import "./styles.css";
import Header from "./components/Header.jsx";
import Steps from "./components/Steps.jsx";
import Footer from "./components/Footer.jsx";
import {
  TODAY,
  MONTHS_NOMINATIVE,
  MONTHS_GENITIVE,
  DAYS_OF_WEEK,
  buildCalendarGrid,
  isDateSelectable,
} from "./utils/date.js";
import { getSlotsForDay } from "./utils/slots.js";

function Calendar({
  currentMonth,
  currentYear,
  selectedDay,
  onDayClick,
  onPrevMonth,
  onNextMonth,
}) {
  const weeks = buildCalendarGrid(currentYear, currentMonth);

  return (
    <section className="calendar" aria-label="Календарь">
      <div className="calendar-head">
        <span className="month">
          {MONTHS_NOMINATIVE[currentMonth]} {currentYear}
        </span>
        <div className="calendar-nav">
          <button className="nav-btn nav-prev" type="button" onClick={onPrevMonth}>
            ‹
          </button>
          <button className="nav-btn nav-next" type="button" onClick={onNextMonth}>
            ›
          </button>
        </div>
      </div>

      <div className="days-labels">
        <span>Пн</span>
        <span>Вт</span>
        <span>Ср</span>
        <span>Чт</span>
        <span>Пт</span>
        <span>Сб</span>
        <span>Вс</span>
      </div>

      <div className="days-grid">
        {weeks.map((week, weekIndex) => (
          <div className="week-row" key={weekIndex}>
            {week.map((cell, dayIndex) => {
              const isToday =
                !cell.otherMonth &&
                cell.day === TODAY.day &&
                currentMonth === TODAY.month &&
                currentYear === TODAY.year;

              const isSelected = !cell.otherMonth && cell.day === selectedDay;

              const selectable =
                !cell.otherMonth &&
                isDateSelectable(cell.day, currentMonth, currentYear, TODAY);

              let className = "day";
              if (cell.otherMonth) className += " muted";
              if (isToday) className += " today";
              if (isSelected) className += " selected";
              if (!selectable) className += " disabled";

              return (
                <button
                  className={className}
                  type="button"
                  key={dayIndex}
                  disabled={!selectable}
                  onClick={selectable ? () => onDayClick(cell.day) : undefined}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

function TimeSlots({ slots, selectedTime, onSlotClick }) {
  return (
    <section className="time" aria-label="Доступное время">
      <h2 className="time-title">Доступное время</h2>
      {slots.length === 0 ? (
        <div className="time-grid">
          <div className="time-empty">В этот день нет доступного времени</div>
        </div>
      ) : (
        <div className="time-grid">
          {slots.map((slot) => {
            let className = "slot";
            if (!slot.available) className += " busy";
            if (slot.available && slot.time === selectedTime) {
              className += " selected";
            }

            return (
              <button
                className={className}
                key={slot.time}
                disabled={!slot.available}
                onClick={slot.available ? () => onSlotClick(slot.time) : undefined}
              >
                {slot.time}
                {!slot.available && <span className="slot-note">Занято</span>}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

function BookingBottomBar({
  selectedDay,
  currentMonth,
  currentYear,
  selectedTime,
  onNext,
}) {
  const dateObj = new Date(currentYear, currentMonth, selectedDay);
  const dayName = DAYS_OF_WEEK[dateObj.getDay()];
  const monthName = MONTHS_GENITIVE[currentMonth];

  const timePart = selectedTime ? selectedTime : "время не выбрано";

  return (
    <div className="selected-bar">
      <div className="selected-info">
        <span className="label">Выбранная дата и время:</span>
        <span className="value">
          {dayName}, {selectedDay} {monthName} {currentYear} • {timePart}
        </span>
      </div>
      <button className="next-btn" type="button" onClick={onNext}>
        Далее
      </button>
    </div>
  );
}

export default function App() {
  const [currentMonth, setCurrentMonth] = useState(TODAY.month);
  const [currentYear, setCurrentYear] = useState(TODAY.year);
  const [selectedDay, setSelectedDay] = useState(TODAY.day);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(getSlotsForDay(TODAY.day));

  function handleDayClick(day) {
    setSelectedDay(day);
    setSelectedTime(null);
    setSlots(getSlotsForDay(day));
  }

  function handleSlotClick(time) {
    setSelectedTime(time);
  }

  function handlePrevMonth() {
    setCurrentMonth((prevMonth) => {
      if (prevMonth === 0) {
        setCurrentYear((prevYear) => prevYear - 1);
        return 11;
      }
      return prevMonth - 1;
    });
  }

  function handleNextMonth() {
    setCurrentMonth((prevMonth) => {
      if (prevMonth === 11) {
        setCurrentYear((prevYear) => prevYear + 1);
        return 0;
      }
      return prevMonth + 1;
    });
  }

  function handleNext() {
    if (!selectedTime) {
      alert("Пожалуйста, выберите время");
      return;
    }
    alert(
      "Запись: " +
        selectedDay + " " +
        MONTHS_GENITIVE[currentMonth] + " " +
        currentYear + " в " + selectedTime
    );
  }

  return (
    <div className="page">
      <Header />
      <Steps />

      <main className="main">
        <h1 className="page-title">Выберите дату и время</h1>

        <div className="panels">
          <Calendar
            currentMonth={currentMonth}
            currentYear={currentYear}
            selectedDay={selectedDay}
            onDayClick={handleDayClick}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
          />
          <TimeSlots
            slots={slots}
            selectedTime={selectedTime}
            onSlotClick={handleSlotClick}
          />
        </div>

        <BookingBottomBar
          selectedDay={selectedDay}
          currentMonth={currentMonth}
          currentYear={currentYear}
          selectedTime={selectedTime}
          onNext={handleNext}
        />
      </main>

      <Footer />
    </div>
  );
}

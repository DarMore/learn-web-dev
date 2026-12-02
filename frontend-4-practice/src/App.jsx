import { useEffect, useState } from "react";
import { fetchToday, fetchSlots } from "./api";
import { getCalendarGrid } from "./utils/date";
import Header from "./components/Header";
import Steps from "./components/Steps";
import Footer from "./components/Footer";

const MONTHS = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];
const MONTHS_GENITIVE = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря",
];
const WEEKDAYS_SHORT = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

function App() {
  const [today, setToday] = useState(null);
  const [todayLoading, setTodayLoading] = useState(true);
  const [todayError, setTodayError] = useState(null);

  const [year, setYear] = useState(null);
  const [month, setMonth] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);

  const [slots, setSlots] = useState(new Array());
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);

  const [selectedTime, setSelectedTime] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setTodayLoading(true);
        setTodayError(null);
        const data = await fetchToday();
        setToday(data);
        setYear(data.year);
        setMonth(data.month);
        setSelectedDay(data.day);
      } catch (err) {
        setTodayError(err.message);
      } finally {
        setTodayLoading(false);
      }
    }
    load();
  }, new Array());

  useEffect(() => {
    if (year === null || month === null || selectedDay === null) {
      return;
    }
    const date = { day: selectedDay, month: month, year: year };

    async function load() {
      try {
        setSlotsLoading(true);
        setSlotsError(null);
        setSlots(new Array());
        const data = await fetchSlots(date);
        if (
          data.date.day === selectedDay &&
          data.date.month === month &&
          data.date.year === year
        ) {
          setSlots(data.slots);
        }
      } catch (err) {
        setSlotsError(err.message);
      } finally {
        setSlotsLoading(false);
      }
    }
    load();
  }, [selectedDay, month, year]);

  function handleDayClick(cell) {
    setSelectedDay(cell.day);
    setSelectedTime(null);
  }

  function handlePrevMonth() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  }

  function handleNextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  }

  function handleTimeClick(slot) {
    setSelectedTime(slot.time);
  }

  function handleNext() {
    alert(
      "Запись: " +
        selectedDay + " " + MONTHS_GENITIVE[month] + " " + year +
        ", " + selectedTime
    );
  }

  function isBeforeToday(cell) {
    const cellDate = new Date(cell.year, cell.month, cell.day);
    const nowDate = new Date(today.year, today.month, today.day);
    return cellDate < nowDate;
  }

  if (todayLoading) {
    return (
      <div className="page">
        <main className="main">
          <p className="time-empty">Загрузка…</p>
        </main>
      </div>
    );
  }

  if (todayError) {
    return (
      <div className="page">
        <main className="main">
          <p className="time-empty">
            Не удалось загрузить данные: {todayError}
          </p>
        </main>
      </div>
    );
  }

  const cells = getCalendarGrid(year, month);
  const weeks = new Array();
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div className="page">
      <Header />
      <Steps />
      <main className="main">
        <h1 className="page-title">Выбор даты и времени</h1>

        <div className="panels">
          <section className="calendar">
            <div className="calendar-head">
              <span className="month">
                {MONTHS[month]} {year}
              </span>
              <div className="calendar-nav">
                <button
                  type="button"
                  className="nav-btn"
                  aria-label="Предыдущий месяц"
                  onClick={handlePrevMonth}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="nav-btn"
                  aria-label="Следующий месяц"
                  onClick={handleNextMonth}
                >
                  ›
                </button>
              </div>
            </div>

            <div className="days-labels">
              {WEEKDAYS_SHORT.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>

            {weeks.map((week, wi) => (
              <div className="week-row" key={wi}>
                {week.map((cell, ci) => {
                  const disabled = cell.isDisabled || isBeforeToday(cell);
                  const isSelected =
                    !cell.isOtherMonth &&
                    cell.day === selectedDay &&
                    cell.month === month &&
                    cell.year === year;
                  const isToday =
                    !cell.isOtherMonth &&
                    cell.day === today.day &&
                    cell.month === today.month &&
                    cell.year === today.year;

                  let className = "day";
                  if (disabled) {
                    className += " disabled";
                  }
                  if (cell.isOtherMonth) {
                    className += " muted";
                  }
                  if (isToday) {
                    className += " today";
                  }
                  if (isSelected) {
                    className += " selected";
                  }

                  return (
                    <button
                      type="button"
                      key={ci}
                      className={className}
                      disabled={disabled}
                      onClick={() => handleDayClick(cell)}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>
            ))}
          </section>

          <section className="time">
            <h2 className="time-title">Доступное время</h2>
            <div className="time-grid">
              {slotsLoading && <p className="time-empty">Загрузка…</p>}
              {slotsError && <p className="time-empty">Ошибка: {slotsError}</p>}
              {!slotsLoading && !slotsError && slots.length === 0 && (
                <p className="time-empty">В этот день нет доступного времени</p>
              )}
              {!slotsLoading &&
                !slotsError &&
                slots.map((slot) => (
                  <button
                    type="button"
                    key={slot.time}
                    className={
                      "slot" +
                      (slot.available ? "" : " busy") +
                      (slot.time === selectedTime ? " selected" : "")
                    }
                    disabled={!slot.available}
                    onClick={() => handleTimeClick(slot)}
                  >
                    {slot.time}
                    {!slot.available && <span className="slot-note">Занято</span>}
                  </button>
                ))}
            </div>
          </section>
        </div>

        <div className="selected-bar">
          <div className="selected-info">
            <span className="label">Дата и время</span>
            <span className="value">
              {selectedDay} {MONTHS_GENITIVE[month]} {year}
              {selectedTime ? ", " + selectedTime : ""}
            </span>
          </div>
          <button
            type="button"
            className="next-btn"
            disabled={!selectedTime}
            onClick={handleNext}
          >
            Далее
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;

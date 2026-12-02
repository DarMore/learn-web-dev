import { getCalendarGrid } from "../utils/date";

const MONTHS = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];
const WEEKDAYS_SHORT = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export default function Calendar({
  year,
  month,
  today,
  selectedDay,
  onDayClick,
  onPrevMonth,
  onNextMonth,
}) {
  function isBeforeToday(cell) {
    const cellDate = new Date(cell.year, cell.month, cell.day);
    const nowDate = new Date(today.year, today.month, today.day);
    return cellDate < nowDate;
  }

  const cells = getCalendarGrid(year, month);
  const weeks = new Array();
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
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
            onClick={onPrevMonth}
          >
            ‹
          </button>
          <button
            type="button"
            className="nav-btn"
            aria-label="Следующий месяц"
            onClick={onNextMonth}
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
                onClick={() => onDayClick(cell)}
              >
                {cell.day}
              </button>
            );
          })}
        </div>
      ))}
    </section>
  );
}

import { getCalendarGrid, isSameDay, formatMonthYear } from "../utils/date";

function Calendar({
  year,
  month,
  onMonthChange,
  onDaySelect,
  selectedDay,
  minDate,
}) {
  const cells = getCalendarGrid(year, month);

  // Нарезаем плоский массив ячеек на недели по 7 штук
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  const monthLabel = formatMonthYear(year, month);

  function handlePrev() {
    onMonthChange(month === 0 ? year - 1 : year, month === 0 ? 11 : month - 1);
  }

  function handleNext() {
    onMonthChange(month === 11 ? year + 1 : year, month === 11 ? 0 : month + 1);
  }

  function handleDayClick(cell) {
    if (cell.isCurrentMonth && !isDisabled(cell)) {
      onDaySelect(cell.dateObj);
    }
  }

  function isDisabled(cell) {
    if (!cell.isCurrentMonth) return true;
    if (cell.isDisabled) return true;
    if (minDate && cell.dateObj < minDate) return true;
    return false;
  }

  function buildClassName(cell) {
    let className = "day";
    if (!cell.isCurrentMonth) className += " muted";
    if (isDisabled(cell)) className += " disabled";
    if (cell.isToday && cell.isCurrentMonth) className += " today";
    if (selectedDay && cell.isCurrentMonth && isSameDay(cell.dateObj, selectedDay)) {
      className += " selected";
    }
    return className;
  }

  return (
    <section className="calendar">
      <div className="calendar-head">
        <span className="month">{monthLabel}</span>
        <div className="calendar-nav">
          <button className="nav-btn nav-prev" type="button" onClick={handlePrev}>
            ‹
          </button>
          <button className="nav-btn nav-next" type="button" onClick={handleNext}>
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
            {week.map((cell, cellIndex) => (
              <button
                className={buildClassName(cell)}
                type="button"
                key={cellIndex}
                disabled={isDisabled(cell)}
                onClick={() => handleDayClick(cell)}
              >
                {cell.dateObj.getDate()}
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Calendar;

export function getCalendarGrid(year, month) {
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7;
  const daysInMonth = lastDayOfMonth.getDate();

  const grid = new Array();

  const prevMonthLastDay = new Date(year, month, 0).getDate();
  for (let i = 1; i <= startOffset; i++) {
    const date = new Date(year, month - 1, prevMonthLastDay - startOffset + i);
    grid.push({
      day: date.getDate(),
      month: date.getMonth(),
      year: date.getFullYear(),
      dateObj: date,
      isOtherMonth: true,
      isDisabled: true,
    });
  }

  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(year, month, i);
    grid.push({
      day: date.getDate(),
      month: date.getMonth(),
      year: date.getFullYear(),
      dateObj: date,
      isOtherMonth: false,
      isDisabled: false,
    });
  }

  const remainingCells = 42 - grid.length;
  for (let i = 1; i <= remainingCells; i++) {
    const date = new Date(year, month + 1, i);
    grid.push({
      day: date.getDate(),
      month: date.getMonth(),
      year: date.getFullYear(),
      dateObj: date,
      isOtherMonth: true,
      isDisabled: true,
    });
  }

  return grid;
}

export function isSameDay(date1, date2) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

export function formatMonthYear(year, month) {
  const date = new Date(year, month, 1);
  return date.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
}

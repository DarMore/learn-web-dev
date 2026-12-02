const MONTHS_GENITIVE = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря",
];

export default function BookingBottomBar({ selectedDay, month, year, selectedTime }) {
  if (selectedDay === null) {
    return null;
  }

  function handleNext() {
    alert(
      "Запись: " +
        selectedDay + " " + MONTHS_GENITIVE[month] + " " + year +
        ", " + selectedTime
    );
  }

  return (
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
  );
}

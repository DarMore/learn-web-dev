export default function TimeSlots({ slots, slotsLoading, slotsError, selectedTime, onTimeClick }) {
  return (
    <section className="time">
      <h2 className="time-title">Доступное время</h2>
      <div className="time-grid">
        {slotsLoading && <p className="time-empty">Загрузка…</p>}
        {slotsError && <p className="time-empty">Ошибка: {slotsError}</p>}
        {!slotsLoading && !slotsError && slots.length === 0 && (
          <p className="time-empty">Выберите день, чтобы увидеть время</p>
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
              onClick={() => onTimeClick(slot)}
            >
              {slot.time}
              {!slot.available && <span className="slot-note">Занято</span>}
            </button>
          ))}
      </div>
    </section>
  );
}

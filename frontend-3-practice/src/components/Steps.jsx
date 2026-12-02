const STEPS = [
  { number: 1, label: "Услуга", state: "done" },
  { number: 2, label: "Мастер", state: "done" },
  { number: 3, label: "Дата и время", state: "active" },
  { number: 4, label: "Подтверждение", state: "" },
  { number: 5, label: "Готово", state: "" },
];

export default function Steps() {
  return (
    <section className="steps" aria-label="Этапы записи">
      {STEPS.map((step) => (
        <div className={"step " + step.state} key={step.number}>
          <span className="step-circle">{step.number}</span>
          <span className="step-label">{step.label}</span>
        </div>
      ))}
    </section>
  );
}

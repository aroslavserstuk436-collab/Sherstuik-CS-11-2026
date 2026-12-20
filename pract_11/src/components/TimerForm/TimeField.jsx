export default function TimeField({ label, value, onChange, max = 59 }) {
  function step(amount) {
    const next = Number(value) + amount;
    onChange(String(Math.min(max, Math.max(0, next))).padStart(2, "0"));
  }

  return (
    <div>
      <label htmlFor={label}>{label}</label>
      <div className="stepper">
        <button
          type="button"
          aria-label={"Decrease " + label}
          onClick={() => step(-1)}
        >
          ‹
        </button>
        <input
          id={label}
          type="number"
          min="0"
          max={max}
          required
          value={value}
          onBlur={() => onChange(String(value).padStart(2, "0"))}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          type="button"
          aria-label={"Increase " + label}
          onClick={() => step(1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}

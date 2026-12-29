import "./TimerForm.css";
import { useRef, useEffect, useState } from "react";
import TimeField from "./TimeField";

function twoDigits(value) {
  return String(value).padStart(2, "0");
}

export default function TimerForm({ initial, onSave, onClose }) {
  const dialog = useRef(null);
  const duration = initial.duration ?? 0;
  const [name, setName] = useState(initial.name ?? "");
  const [hours, setHours] = useState(twoDigits(Math.floor(duration / 3600)));
  const [minutes, setMinutes] = useState(
    twoDigits(Math.floor(duration / 60) % 60)
  );
  const [seconds, setSeconds] = useState(twoDigits(duration % 60));
  const total = Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
  const title = name.trim();
  const canSave = title !== "" && total > 0;

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  function submit(event) {
    event.preventDefault();
    if (canSave) onSave(title, total);
  }

  return (
    <dialog ref={dialog} onCancel={onClose} aria-labelledby="form-title">
      <form onSubmit={submit}>
        <header>
          <h2 id="form-title">{initial.id ? "Edit Timer" : "Add Timer"}</h2>
          <button type="button" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </header>
        <div className="fields">
          <div className="units">
            <TimeField
              label="Hours"
              value={hours}
              onChange={setHours}
              max={9999}
            />
            <TimeField label="Minutes" value={minutes} onChange={setMinutes} />
            <TimeField label="Seconds" value={seconds} onChange={setSeconds} />
          </div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>
        <footer>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button disabled={!canSave}>
            {initial.id ? "Save" : "Start"}
          </button>
        </footer>
      </form>
    </dialog>
  );
}

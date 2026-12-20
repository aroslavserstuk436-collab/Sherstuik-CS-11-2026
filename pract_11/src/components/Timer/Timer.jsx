import "./Timer.css";
import ProgressBar from "../ProgressBar/ProgressBar";

function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

export default function Timer({ timer, onToggle, onReset, onEdit, onDelete }) {
  const { name, duration, remaining, deadline } = timer;
  const seconds = Math.ceil(remaining / 1000);
  let action = "Pause";
  if (remaining === 0) action = "Done";
  else if (deadline === null) {
    action = remaining === duration * 1000 ? "Start" : "Resume";
  }

  return (
    <article>
      <div className="timer-row">
        <output>{formatTime(seconds)}</output>
        <button onClick={onToggle} disabled={remaining === 0}>
          {action}
        </button>
        <button onClick={onReset}>Reset</button>
      </div>
      <div className="caption">
        {name} ({formatTime(duration)})<button onClick={onEdit}>✎ Edit</button>
        <button onClick={onDelete}>Delete</button>
      </div>
      <ProgressBar duration={duration} remaining={remaining} />
    </article>
  );
}

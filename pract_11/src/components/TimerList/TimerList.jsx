import "./TimerList.css";
import Timer from "../Timer/Timer";

export default function TimerList({
  timers,
  onToggle,
  onReset,
  onEdit,
  onDelete
}) {
  return (
    <main className="timer-list">
      {timers.map((timer) => (
        <Timer
          key={timer.id}
          timer={timer}
          onToggle={() => onToggle(timer.id)}
          onReset={() => onReset(timer.id)}
          onEdit={() => onEdit(timer)}
          onDelete={() => onDelete(timer.id)}
        />
      ))}
    </main>
  );
}

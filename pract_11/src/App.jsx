import { useEffect, useRef, useState } from "react";
import Header from "./components/Header/Header";
import TimerForm from "./components/TimerForm/TimerForm";
import TimerList from "./components/TimerList/TimerList";

export default function App() {
  const [timers, setTimers] = useState([]);
  const [editing, setEditing] = useState(null);
  const nextId = useRef(1);
  const running = timers.some((timer) => timer.deadline !== null);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      const now = Date.now();
      setTimers((current) =>
        current.map((timer) => {
          if (timer.deadline === null) return timer;
          const remaining = Math.max(0, timer.deadline - now);
          return {
            ...timer,
            remaining,
            deadline: remaining ? timer.deadline : null
          };
        })
      );
    }, 200);

    return () => clearInterval(interval);
  }, [running]);

  function saveTimer(name, duration) {
    const remaining = duration * 1000;
    const timer = {
      id: editing.id ?? nextId.current++,
      name,
      duration,
      remaining,
      deadline: Date.now() + remaining
    };

    if (editing.id) {
      setTimers((current) =>
        current.map((item) => {
          if (item.id !== editing.id) return item;
          if (item.duration === duration) return { ...item, name };
          return timer;
        })
      );
    } else {
      setTimers((current) => [...current, timer]);
    }
    setEditing(null);
  }

  function toggleTimer(id) {
    const now = Date.now();
    setTimers((current) =>
      current.map((timer) => {
        if (timer.id !== id || timer.remaining === 0) return timer;
        if (timer.deadline === null) {
          return { ...timer, deadline: now + timer.remaining };
        }
        return {
          ...timer,
          deadline: null,
          remaining: Math.max(0, timer.deadline - now)
        };
      })
    );
  }

  function resetTimer(id) {
    setTimers((current) =>
      current.map((timer) => {
        if (timer.id !== id) return timer;
        return { ...timer, remaining: timer.duration * 1000, deadline: null };
      })
    );
  }

  function deleteTimer(id) {
    setTimers((current) => current.filter((timer) => timer.id !== id));
  }

  return (
    <>
      <Header onAdd={() => setEditing({})} />
      {editing && (
        <TimerForm
          initial={editing}
          onSave={saveTimer}
          onClose={() => setEditing(null)}
        />
      )}
      <TimerList
        timers={timers}
        onToggle={toggleTimer}
        onReset={resetTimer}
        onEdit={setEditing}
        onDelete={deleteTimer}
      />
    </>
  );
}

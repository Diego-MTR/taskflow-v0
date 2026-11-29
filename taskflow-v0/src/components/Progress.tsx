import type { Task } from "../types";

type Props = { tasks: Task[] };

// Bonus : barre de progression (tâches terminées / total)
export function Progress({ tasks }: Props) {
  const done = tasks.filter((t) => t.status === "done").length;
  const percent = tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);
  return (
    <div className="progress">
      <div
        className="progress__bar"
        role="progressbar"
        aria-label="Progression du projet"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <span style={{ width: `${percent}%` }} />
      </div>
      <span className="small muted">{percent} %</span>
    </div>
  );
}

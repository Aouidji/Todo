import { STAGES } from "./stages.js";

export default function Stats({ jobs }) {
  return (
    <>
      <p>مجموع الطلبات: {jobs.length}</p>
      {STAGES.map((stage) => {
        const count = jobs.filter((j) => j.stage === stage).length;
        return (
          <label key={stage} className="stat">
            {stage}: {count}
            <progress value={count} max={jobs.length || 1} />
          </label>
        );
      })}
    </>
  );
}

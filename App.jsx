import { useEffect, useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import Jobs from "./Jobs.jsx";
import Stats from "./Stats.jsx";

const KEY = "job-tracker";

function loadJobs() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [jobs, setJobs] = useState(loadJobs);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(jobs));
    } catch {
      // التخزين غير متاح: يعمل التطبيق دون حفظ
    }
  }, [jobs]);

  return (
    <main>
      <h1>طلباتي الوظيفية</h1>
      <nav>
        <NavLink to="/" end>الطلبات</NavLink>
        <NavLink to="/stats">الإحصائيات</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Jobs jobs={jobs} setJobs={setJobs} />} />
        <Route path="/stats" element={<Stats jobs={jobs} />} />
      </Routes>
    </main>
  );
}

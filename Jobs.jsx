import { useState } from "react";
import { STAGES } from "./stages.js";

const emptyForm = () => ({
  company: "",
  title: "",
  stage: STAGES[0],
  date: new Date().toLocaleDateString("en-CA"),
  notes: "",
});

export default function Jobs({ jobs, setJobs }) {
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const valid = form.company.trim() && form.title.trim();

  function reset() {
    setForm(emptyForm());
    setEditId(null);
  }

  function save(e) {
    e.preventDefault();
    if (!valid) return;
    setJobs(
      editId
        ? jobs.map((j) => (j.id === editId ? { ...form, id: editId } : j))
        : [{ ...form, id: Date.now() }, ...jobs]
    );
    reset();
  }

  function edit(job) {
    setForm({ ...emptyForm(), date: "", ...job });
    setEditId(job.id);
    window.scrollTo(0, 0);
  }

  function remove(id) {
    if (id === editId) reset();
    setJobs(jobs.filter((j) => j.id !== id));
  }

  const query = search.trim().toLowerCase();
  const visible = jobs.filter(
    (j) =>
      (!filter || j.stage === filter) &&
      `${j.company} ${j.title} ${j.notes ?? ""}`.toLowerCase().includes(query)
  );

  return (
    <>
      <form onSubmit={save}>
        <input placeholder="اسم الشركة" value={form.company} onChange={update("company")} />
        <input placeholder="المسمى الوظيفي" value={form.title} onChange={update("title")} />
        <select value={form.stage} onChange={update("stage")}>
          {STAGES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <label>
          تاريخ التقديم
          <input type="date" value={form.date} onChange={update("date")} />
        </label>
        <textarea rows="3" placeholder="ملاحظات" value={form.notes} onChange={update("notes")} />
        <button className="primary" disabled={!valid}>
          {editId ? "احفظ التعديل" : "أضف الطلب"}
        </button>
        {editId && <button type="button" onClick={reset}>إلغاء</button>}
      </form>

      <div className="row">
        <input placeholder="ابحث" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">كل المراحل</option>
          {STAGES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {visible.length === 0 && <p className="soft">لا توجد طلبات لعرضها.</p>}
      <ul>
        {visible.map((j) => (
          <li key={j.id} data-stage={j.stage}>
            <div>
              <strong>{j.company}</strong> <span className="badge">{j.stage}</span>
              <div className="soft">{j.title}</div>
              {j.date && <div className="soft">{j.date}</div>}
              {j.notes && <p className="notes">{j.notes}</p>}
            </div>
            <div className="row">
              <button onClick={() => edit(j)}>عدّل</button>
              <button onClick={() => remove(j.id)}>احذف</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

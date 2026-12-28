import { useState } from "react";
import { STAGES } from "./stages.js";

const EMPTY = { company: "", title: "", stage: STAGES[0] };

export default function Jobs({ jobs, setJobs }) {
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const valid = form.company.trim() && form.title.trim();

  function reset() {
    setForm(EMPTY);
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
    setForm(job);
    setEditId(job.id);
    window.scrollTo(0, 0);
  }

  function remove(id) {
    setJobs(jobs.filter((j) => j.id !== id));
    if (id === editId) reset();
  }

  const query = search.trim().toLowerCase();
  const visible = jobs.filter(
    (j) =>
      (!filter || j.stage === filter) &&
      `${j.company} ${j.title}`.toLowerCase().includes(query)
  );

  return (
    <>
      <form onSubmit={save}>
        <input aria-label="الشركة" placeholder="اسم الشركة" value={form.company} onChange={update("company")} />
        <input aria-label="الوظيفة" placeholder="المسمى الوظيفي" value={form.title} onChange={update("title")} />
        <select aria-label="المرحلة" value={form.stage} onChange={update("stage")}>
          {STAGES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="primary" disabled={!valid}>{editId ? "احفظ التعديل" : "أضف الطلب"}</button>
        {editId && <button type="button" onClick={reset}>إلغاء</button>}
      </form>

      <div className="row">
        <input aria-label="بحث" placeholder="ابحث" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="تصفية" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">كل المراحل</option>
          {STAGES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {visible.length === 0 && <p className="soft">لا توجد طلبات لعرضها.</p>}
      <ul>
        {visible.map((j) => (
          <li key={j.id}>
            <div>
              <strong>{j.company}</strong>
              <div className="soft">{j.title}، {j.stage}</div>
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

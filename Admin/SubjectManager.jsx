import React, { useEffect, useState } from "react";
import api from "../Api/axios";

const SubjectManager = () => {
  const [exams, setExams] = useState([]);
  const [examId, setExamId] = useState("");
  const [name, setName] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    api.get("/admin/exams").then(res => setExams(res.data));
  }, []);

  const loadSubjects = async (id) => {
    if (!id) {
      setSubjects([]);
      return;
    }
    const res = await api.get(`/admin/subjects?examId=${id}`);
    setSubjects(res.data);
  };

  const submit = async () => {
    if (!examId) return alert("Select exam first");
    if (!name.trim()) return alert("Enter subject name");

    if (editId) {
      await api.put(`/admin/subjects/${editId}`, { name });
      alert("✅ Subject updated");
    } else {
      await api.post("/admin/subjects", { name, examId });
      alert("✅ Subject added");
    }

    setName("");
    setEditId(null);
    loadSubjects(examId);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this subject?")) return;
    await api.delete(`/admin/subjects/${id}`);
    loadSubjects(examId);
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-xl mx-auto">
      <h2 className="font-bold mb-4">Subject Manager</h2>

      {/* EXAM SELECT */}
      <select
        value={examId}
        onChange={(e) => {
          setExamId(e.target.value);
          setEditId(null);
          setName("");
          loadSubjects(e.target.value);
        }}
        className="border p-2 w-full mb-2"
      >
        <option value="">Select Exam</option>
        {exams.map(e => (
          <option key={e.id} value={e.id}>{e.name}</option>
        ))}
      </select>

      {/* INPUT */}
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Subject name"
        className="border p-2 w-full mb-2"
        disabled={!examId}
      />

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        disabled={!examId}
      >
        {editId ? "Update Subject" : "Add Subject"}
      </button>

      {/* LIST */}
      <ul className="mt-4">
        {subjects.map(s => (
          <li
            key={s.id}
            className="flex justify-between items-center border-b py-2"
          >
            <span>{s.name}</span>
            <div className="space-x-3">
              <button
                onClick={() => {
                  setEditId(s.id);
                  setName(s.name);
                }}
                className="text-blue-600"
              >
                Edit
              </button>
              <button
                onClick={() => remove(s.id)}
                className="text-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SubjectManager;

import React, { useEffect, useState } from "react";
import api from "../Api/axios";

const TopicManager = () => {
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [examId, setExamId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    api.get("/admin/exams").then(res => setExams(res.data));
  }, []);

  const loadSubjects = async (eid) => {
    const res = await api.get(`/admin/subjects?examId=${eid}`);
    setSubjects(res.data);
    setSubjectId("");
    setTopics([]);
  };

  const loadTopics = async (sid) => {
    if (!sid) return;
    const res = await api.get(`/admin/topics?subjectId=${sid}`);
    setTopics(res.data);
  };

  const submit = async () => {
    if (!subjectId) return alert("Select subject first");
    if (!name.trim()) return alert("Enter topic name");

    if (editId) {
      await api.put(`/admin/topics/${editId}`, {
        name,
        subjectId
      });
      alert("✅ Topic updated");
    } else {
      await api.post("/admin/topics", {
        name,
        subjectId
      });
      alert("✅ Topic added");
    }

    setName("");
    setEditId(null);
    loadTopics(subjectId);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this topic?")) return;
    await api.delete(`/admin/topics/${id}`);
    loadTopics(subjectId);
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-xl mx-auto">
      <h2 className="font-bold mb-4">Topic Manager</h2>

      {/* EXAM */}
      <select
        value={examId}
        onChange={e => {
          setExamId(e.target.value);
          loadSubjects(e.target.value);
        }}
        className="border p-2 w-full mb-2"
      >
        <option value="">Select Exam</option>
        {exams.map(e => (
          <option key={e.id} value={e.id}>{e.name}</option>
        ))}
      </select>

      {/* SUBJECT */}
      <select
        value={subjectId}
        onChange={e => {
          setSubjectId(e.target.value);
          loadTopics(e.target.value);
        }}
        className="border p-2 w-full mb-2"
        disabled={!examId}
      >
        <option value="">Select Subject</option>
        {subjects.map(s => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      {/* INPUT */}
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Topic name"
        className="border p-2 w-full mb-2"
        disabled={!subjectId}
      />

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        disabled={!subjectId}
      >
        {editId ? "Update Topic" : "Add Topic"}
      </button>

      {/* LIST */}
      <ul className="mt-4">
        {topics.map(t => (
          <li
            key={t.id}
            className="flex justify-between items-center border-b py-2"
          >
            <span>{t.name}</span>
            <div className="space-x-3">
              <button
                onClick={() => {
                  setEditId(t.id);
                  setName(t.name);
                }}
                className="text-blue-600"
              >
                Edit
              </button>
              <button
                onClick={() => remove(t.id)}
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

export default TopicManager;

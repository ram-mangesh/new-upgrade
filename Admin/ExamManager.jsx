import React, { useEffect, useState } from "react";
import api from "../Api/axios";

const ExamManager = () => {
  const [exams, setExams] = useState([]);
  const [name, setName] = useState("");
  const [editExam, setEditExam] = useState(null);

  const loadExams = async () => {
    const res = await api.get("/admin/exams");
    setExams(res.data);
  };

  useEffect(() => {
    loadExams();
  }, []);

  const submit = async () => {
    if (!name.trim()) {
      alert("Exam name required");
      return;
    }

    if (editExam) {
      await api.put(`/admin/exams/${editExam.id}`, { name });
      alert("✅ Exam updated");
    } else {
      await api.post("/admin/exams", { name });
      alert("✅ Exam added");
    }

    setName("");
    setEditExam(null);
    loadExams();
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this exam?")) return;
    await api.delete(`/admin/exams/${id}`);
    loadExams();
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-xl mx-auto">
      <h2 className="font-bold text-xl mb-4">Exam Manager</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Exam name (e.g. SSC CGL)"
        className="border p-2 w-full mb-3 rounded"
      />

      <button
        onClick={submit}
        className="bg-blue-600 text-white w-full py-2 rounded mb-4"
      >
        {editExam ? "Update Exam" : "Add Exam"}
      </button>

      <ul>
        {exams.map((exam) => (
          <li
            key={exam.id}
            className="flex justify-between items-center border-b py-2"
          >
            <span>{exam.name}</span>

            <div className="space-x-3">
              <button
                onClick={() => {
                  setEditExam(exam);
                  setName(exam.name);
                }}
                className="text-blue-600"
              >
                Edit
              </button>

              <button
                onClick={() => remove(exam.id)}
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

export default ExamManager;

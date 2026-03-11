import React, { useEffect, useState } from "react";
import api from "../Api/axios";

const emptyForm = {
  question: "",
  type: "MCQ",
  difficulty: "EASY",
  options: ["", "", "", ""],
  correct: 0,
  correctMultiple: [],
  correctNumeric: "",
  tolerance: ""
};

const QuestionForm = ({
  topicId,
  editQuestion,
  setEditQuestion,
  refresh
}) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editQuestion) {
      setForm({
        question: editQuestion.question || "",
        type: editQuestion.type || "MCQ",
        difficulty: editQuestion.difficulty || "EASY",
        options: editQuestion.options || ["", "", "", ""],
        correct: editQuestion.correct ?? 0,
        correctMultiple: editQuestion.correctMultiple || [],
        correctNumeric: editQuestion.correctNumeric || "",
        tolerance: editQuestion.tolerance || ""
      });
    } else {
      setForm(emptyForm);
    }
  }, [editQuestion]);

  const handleOptionChange = (i, value) => {
    const updated = [...form.options];
    updated[i] = value;
    setForm({ ...form, options: updated });
  };

  const handleMultiCorrect = (i) => {
    let updated;
    if (form.correctMultiple.includes(i)) {
      updated = form.correctMultiple.filter(x => x !== i);
    } else {
      updated = [...form.correctMultiple, i];
    }
    setForm({ ...form, correctMultiple: updated });
  };

  const submit = async () => {
    if (!topicId) return alert("Select topic first");
    if (!form.question.trim()) return alert("Enter question");

    const payload = {
      question: form.question,
      topicId: Number(topicId),
      type: form.type,
      difficulty: form.difficulty,
      options: form.type !== "NAQ" ? form.options : null,
      correct: form.type === "MCQ" ? form.correct : null,
      correctMultiple:
        form.type === "MULTI" ? form.correctMultiple : null,
      correctNumeric:
        form.type === "NAQ" ? Number(form.correctNumeric) : null,
      tolerance:
        form.type === "NAQ" ? Number(form.tolerance) : null
    };

    try {
      if (editQuestion) {
        await api.put(`/admin/questions/${editQuestion.id}`, payload);
        alert("✅ Question Updated");
      } else {
        await api.post("/admin/questions", payload);
        alert("✅ Question Added");
      }

      setForm(emptyForm);
      setEditQuestion(null);
      refresh();
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save question");
    }
  };

  return (
    <div className="bg-gray-50 p-6 rounded shadow mb-6">
      <h3 className="font-bold mb-3">
        {editQuestion ? "Edit Question" : "Add Question"}
      </h3>

      {/* QUESTION */}
      <input
        value={form.question}
        onChange={(e) =>
          setForm({ ...form, question: e.target.value })
        }
        placeholder="Question"
        className="border p-2 w-full mb-3 rounded"
      />

      {/* TYPE */}
      <select
        value={form.type}
        onChange={(e) =>
          setForm({ ...form, type: e.target.value })
        }
        className="border p-2 w-full mb-3 rounded"
      >
        <option value="MCQ">MCQ</option>
        <option value="MULTI">Multiple Correct</option>
        <option value="NAQ">Numeric Answer</option>
      </select>

      {/* DIFFICULTY */}
      <select
        value={form.difficulty}
        onChange={(e) =>
          setForm({ ...form, difficulty: e.target.value })
        }
        className="border p-2 w-full mb-4 rounded"
      >
        <option value="EASY">Easy</option>
        <option value="MEDIUM">Medium</option>
        <option value="DIFFICULT">Difficult</option>
      </select>

      {/* OPTIONS FOR MCQ & MULTI */}
      {form.type !== "NAQ" &&
        form.options.map((opt, i) => (
          <div key={i} className="mb-2">
            <input
              value={opt}
              onChange={(e) =>
                handleOptionChange(i, e.target.value)
              }
              placeholder={`Option ${i + 1}`}
              className="border p-2 w-full rounded mb-1"
            />

            {form.type === "MCQ" && (
              <label className="text-sm">
                <input
                  type="radio"
                  checked={form.correct === i}
                  onChange={() =>
                    setForm({ ...form, correct: i })
                  }
                  className="mr-2"
                />
                Correct
              </label>
            )}

            {form.type === "MULTI" && (
              <label className="text-sm">
                <input
                  type="checkbox"
                  checked={form.correctMultiple.includes(i)}
                  onChange={() => handleMultiCorrect(i)}
                  className="mr-2"
                />
                Correct
              </label>
            )}
          </div>
        ))}

      {/* NAQ */}
      {form.type === "NAQ" && (
        <>
          <input
            type="number"
            placeholder="Correct Numeric Answer"
            value={form.correctNumeric}
            onChange={(e) =>
              setForm({
                ...form,
                correctNumeric: e.target.value
              })
            }
            className="border p-2 w-full mb-2 rounded"
          />
          <input
            type="number"
            placeholder="Tolerance (optional)"
            value={form.tolerance}
            onChange={(e) =>
              setForm({
                ...form,
                tolerance: e.target.value
              })
            }
            className="border p-2 w-full mb-3 rounded"
          />
        </>
      )}

      <button
        onClick={submit}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        {editQuestion ? "Update" : "Add"}
      </button>
    </div>
  );
};

export default QuestionForm;
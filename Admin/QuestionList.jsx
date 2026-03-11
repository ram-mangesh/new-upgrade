import React from "react";
import api from "../Api/axios";

const QuestionList = ({ questions, onEdit, refresh }) => {

  const remove = async (id) => {
    if (!window.confirm("Delete this question?")) return;
    await api.delete(`/admin/questions/${id}`);
    refresh();
  };

  return (
    <div className="mt-6">
      <h3 className="font-bold mb-2">Questions</h3>

      {questions.length === 0 && (
        <p className="text-gray-500">No questions added yet</p>
      )}

      {questions.map(q => (
        <div
          key={q.id}
          className="border p-4 rounded mb-2 flex justify-between items-start"
        >
          <div>
            <p className="font-semibold">{q.question}</p>
            <p className="text-sm text-gray-600">
              Subject: <b>{q.subject?.name}</b>
            </p>
            <p className="text-sm text-gray-600">
              Topic: <b>{q.topic?.name}</b>
            </p>
          </div>

          <div className="space-x-2">
            <button
              onClick={() => onEdit(q)}
              className="bg-yellow-400 px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => remove(q.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuestionList;
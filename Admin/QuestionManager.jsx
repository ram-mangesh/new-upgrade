import React, { useEffect, useState } from "react";
import api from "../Api/axios";
import QuestionForm from "./QuestionForm";
import QuestionList from "./QuestionList";

const QuestionManager = () => {
  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [questions, setQuestions] = useState([]);

  const [examId, setExamId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [topicId, setTopicId] = useState("");

  const [editQuestion, setEditQuestion] = useState(null);

  /* 🔹 LOAD EXAMS (ONCE) */
  useEffect(() => {
    api.get("/admin/exams")
      .then(res => setExams(res.data))
      .catch(() => alert("Failed to load exams"));
  }, []);

  /* 🔹 LOAD SUBJECTS BY EXAM */
  const loadSubjects = async (eid) => {
    if (!eid) return;

    const res = await api.get(`/admin/subjects?examId=${eid}`);
    setSubjects(res.data);

    // reset below hierarchy
    setSubjectId("");
    setTopics([]);
    setTopicId("");
    setQuestions([]);
    setEditQuestion(null);
  };

  /* 🔹 LOAD TOPICS BY SUBJECT */
  const loadTopics = async (sid) => {
    if (!sid) return;

    const res = await api.get(`/admin/topics?subjectId=${sid}`);
    setTopics(res.data);

    // reset below hierarchy
    setTopicId("");
    setQuestions([]);
    setEditQuestion(null);
  };

  /* 🔹 LOAD QUESTIONS BY TOPIC */
  const loadQuestions = async (tid) => {
    if (!tid) return;

    const res = await api.get(`/admin/questions?topicId=${tid}`);
    setQuestions(res.data);
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-5xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Question Manager</h2>

      {/* 🔹 EXAM SELECT */}
      <select
        value={examId}
        onChange={(e) => {
          const id = e.target.value;
          setExamId(id);
          loadSubjects(id);
        }}
        className="border p-2 w-full mb-2"
      >
        <option value="">Select Exam</option>
        {exams.map(e => (
          <option key={e.id} value={e.id}>
            {e.name}
          </option>
        ))}
      </select>

      {/* 🔹 SUBJECT SELECT */}
      <select
        value={subjectId}
        onChange={(e) => {
          const id = e.target.value;
          setSubjectId(id);
          loadTopics(id);
        }}
        disabled={!examId}
        className="border p-2 w-full mb-2"
      >
        <option value="">Select Subject</option>
        {subjects.map(s => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      {/* 🔹 TOPIC SELECT */}
      <select
        value={topicId}
        onChange={(e) => {
          const id = e.target.value;
          setTopicId(id);
          loadQuestions(id);
        }}
        disabled={!subjectId}
        className="border p-2 w-full mb-4"
      >
        <option value="">Select Topic</option>
        {topics.map(t => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>

      {/* 🔹 QUESTION FORM */}
      {topicId && (
        <QuestionForm
          topicId={Number(topicId)}   // 🔥 ensure number
          editQuestion={editQuestion}
          setEditQuestion={setEditQuestion}
          refresh={() => loadQuestions(topicId)}
        />
      )}

      {/* 🔹 QUESTION LIST */}
      {topicId && (
        <QuestionList
          questions={questions}
          onEdit={setEditQuestion}
          refresh={() => loadQuestions(topicId)}
        />
      )}
    </div>
  );
};

export default QuestionManager;
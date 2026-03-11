import React, { useEffect, useState } from "react";
import api from "../Api/axios";

const TeacherAiGenerator = () => {

  const [file, setFile] = useState(null);

  const [exams, setExams] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);

  const [examId, setExamId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [topicId, setTopicId] = useState("");

  const [prompt, setPrompt] = useState("");
  const [count, setCount] = useState(5);
  const [type, setType] = useState("MCQ");
  const [difficulty, setDifficulty] = useState("EASY");

  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/admin/exams")
      .then(res => setExams(res.data))
      .catch(err => console.log(err));
  }, []);

  const loadSubjects = async (eid) => {
    const res = await api.get(`/admin/subjects?examId=${eid}`);
    setSubjects(res.data);
    setSubjectId("");
    setTopics([]);
    setTopicId("");
  };

  const loadTopics = async (sid) => {
    const res = await api.get(`/admin/topics?subjectId=${sid}`);
    setTopics(res.data);
    setTopicId("");
  };

  const generate = async () => {

    if (!file) return alert("Upload file first");
    if (!topicId) return alert("Select topic first");

    const formData = new FormData();

    formData.append("file", file);
    formData.append("topicId", Number(topicId));
    formData.append("prompt", prompt);
    formData.append("questionCount", count);
    formData.append("type", type);
    formData.append("difficulty", difficulty);

    try {

      setLoading(true);

      await api.post(
        "/assign/generate",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      loadDrafts();

    } catch (err) {

      console.log(err);
      alert("AI generation failed");

    } finally {

      setLoading(false);

    }

  };

  const loadDrafts = async () => {

    const res = await api.get(`/review/drafts/topic/${topicId}`);
    setDrafts(res.data);

  };

  const remove = async (id) => {

    if (!window.confirm("Delete question?")) return;

    await api.delete(`/admin/questions/${id}`);

    loadDrafts();

  };

  const approve = async () => {

    await api.post(`/approve?topicId=${topicId}`);

    alert("Questions approved");

    setDrafts([]);

  };

  return (

    <div className="bg-white p-6 rounded shadow max-w-5xl mx-auto">

      <h2 className="text-xl font-bold mb-4">
        AI Question Generator
      </h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="border p-2 w-full mb-3"
      />

      <select
        value={examId}
        onChange={(e) => {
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

      <select
        value={subjectId}
        onChange={(e) => {
          setSubjectId(e.target.value);
          loadTopics(e.target.value);
        }}
        className="border p-2 w-full mb-2"
      >
        <option value="">Select Subject</option>
        {subjects.map(s => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      <select
        value={topicId}
        onChange={(e) => setTopicId(e.target.value)}
        className="border p-2 w-full mb-3"
      >
        <option value="">Select Topic</option>
        {topics.map(t => (
          <option key={t.id} value={t.id}>{t.name}</option>
        ))}
      </select>

      <textarea
        placeholder="Teacher instruction for AI"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="border p-2 w-full mb-3"
      />

      <input
        type="number"
        value={count}
        onChange={(e) => setCount(e.target.value)}
        className="border p-2 w-full mb-3"
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border p-2 w-full mb-3"
      >
        <option value="MCQ">MCQ</option>
        <option value="MULTI">MULTI</option>
        <option value="NAQ">NAQ</option>
      </select>

      <select
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
        className="border p-2 w-full mb-4"
      >
        <option value="EASY">EASY</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="HARD">HARD</option>
      </select>

      <button
        disabled={loading}
        onClick={generate}
        className="bg-green-600 text-white px-6 py-2 rounded"
      >
        {loading ? "Generating..." : "Generate Questions"}
      </button>

      {drafts.length > 0 && (

        <div className="mt-6">

          <h3 className="font-bold mb-3">Generated Questions</h3>

          {drafts.map(q => (

            <div key={q.id} className="border p-4 rounded mb-3">

              <p className="font-semibold">{q.question}</p>

              <p className="text-sm text-gray-500">
                {q.type} | {q.difficulty}
              </p>

              {q.options && q.options.map((opt,i)=>{

                const correct =
                  q.type==="MCQ"
                    ? q.correct===i
                    : q.correctMultiple?.includes(i)

                return(

                  <div
                    key={i}
                    className={correct ? "text-green-600 font-semibold" : ""}
                  >
                    {String.fromCharCode(65+i)}. {opt}
                    {correct && " ✓"}
                  </div>

                )

              })}

              {q.type==="NAQ" && (
                <div className="text-green-600 font-semibold">
                  Answer: {q.correctNumeric}
                </div>
              )}

              <div className="flex gap-2 mt-3">

                <button
                  onClick={()=>console.log("Edit:",q)}
                  className="bg-yellow-400 px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={()=>remove(q.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

          <button
            onClick={approve}
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            Approve All
          </button>

        </div>

      )}

    </div>

  );
};

export default TeacherAiGenerator;
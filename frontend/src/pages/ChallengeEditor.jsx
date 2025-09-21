import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NavbarStudent from "../components/NavbarStudent";
import Editor from "@monaco-editor/react";
import axios from "axios";

export default function ChallengeEditor() {
  const { id } = useParams();

  const durationMinutes = 5; // 5 minutes timer
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("// Write your code here...");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);

  // Timer countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Auto-close tab when time is up
  useEffect(() => {
    if (timeLeft <= 0) {
      window.open("", "_self"); // focus current tab
      window.close(); // close tab
    }
  }, [timeLeft]);

  // Run code via Judge0 API
  const handleRunCode = async () => {
    setLoading(true);
    setOutput("⏳ Running your code...");

    try {
      const languageMap = {
        c: 50,
        cpp: 54,
        java: 62,
        python: 71,
        javascript: 63,
      };

      const res = await axios.post(
        `${process.env.REACT_APP_JUDGE0_API}/submissions?base64_encoded=false&wait=true`,
        {
          source_code: code,
          language_id: languageMap[language],
          stdin: "",
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-RapidAPI-Key": process.env.REACT_APP_RAPIDAPI_KEY,
            "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
          },
        }
      );

      if (res.data.stdout) setOutput(res.data.stdout);
      else if (res.data.stderr) setOutput("❌ Error:\n" + res.data.stderr);
      else if (res.data.compile_output)
        setOutput("⚠️ Compilation Error:\n" + res.data.compile_output);
      else setOutput("⚠️ No output.");
    } catch (err) {
      console.error(err);
      setOutput("❌ Failed to run code. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // Submit code to backend
  const handleSubmit = async () => {
    setLoading(true);
    try {
      await axios.post(`http://localhost:5000/api/submissions`, {
        challengeId: id,
        code,
        language,
      });

      alert("✅ Code submitted successfully!");
      window.open("", "_self"); // focus tab
      window.close(); // close tab after submission
    } catch (err) {
      console.error(err);
      alert("❌ Submission failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <NavbarStudent />
      <div className="editor-page">
        <h2>Challenge Editor</h2>
        <p>Challenge ID: {id}</p>
        <p>
          ⏰ Time Left:{" "}
          {Math.floor(timeLeft / 60)
            .toString()
            .padStart(2, "0")}
          :{(timeLeft % 60).toString().padStart(2, "0")}
        </p>

        {/* Language Selector */}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="language-select"
        >
          <option value="c">C</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
        </select>

        {/* Code Editor */}
        <Editor
          height="400px"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value)}
        />

        {/* Action buttons */}
        <div className="actions">
          <button onClick={handleRunCode} disabled={loading}>
            ▶ Run Code
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{ marginLeft: "10px" }}
          >
            ✅ Submit
          </button>
        </div>

        {/* Output Section */}
        <div className="output-box">
          <h3>🖥️ Output:</h3>
          <pre>{output}</pre>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .editor-page { padding: 20px; }
        .language-select { margin: 10px 0; padding: 6px; }
        .actions { margin-top: 10px; }
        .output-box {
          margin-top: 20px;
          background: #111;
          color: #0f0;
          padding: 15px;
          border-radius: 8px;
          min-height: 100px;
          white-space: pre-wrap;
        }
        button { padding: 6px 12px; border-radius: 5px; cursor: pointer; }
      `}</style>
    </div>
  );
}

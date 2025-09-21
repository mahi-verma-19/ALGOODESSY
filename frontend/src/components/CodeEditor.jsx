import React, { useState } from "react";
import Editor from "@monaco-editor/react";

export default function CodeEditor({ language = "javascript", defaultCode = "" }) {
  const [code, setCode] = useState(defaultCode);

  const handleEditorChange = (value) => {
    setCode(value);
  };

  const runCode = () => {
    console.log("User Code:", code);
    // 🔹 Later: Send this `code` to your backend/Judge0 API for execution
  };

  return (
    <div className="code-editor-container">
      <Editor
        height="400px"
        language={language}
        theme="vs-dark"
        value={code}
        onChange={handleEditorChange}
      />
      <button onClick={runCode} className="run-btn">
        Run Code
      </button>
    </div>
  );
}

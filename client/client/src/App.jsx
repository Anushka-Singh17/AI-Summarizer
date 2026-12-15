import { useState } from "react";

const App = () => {
  const [text, setText] = useState("");
  const [summarize, setSummarize] = useState("");

  const handleSummary = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await response.json();
      setSummarize(response.ok ? data.summary : data.error || data.Error);
    } catch (err) {
      console.log(err);
      setSummarize("Server se connect nahi hua");
    }
  };
  return (
    <div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={handleSummary}>SUMMARIZE</button>
      <p style={{ whiteSpace: "pre-line" }}>{summarize}</p>
    </div>
  );
};
export default App;

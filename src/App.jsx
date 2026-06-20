import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const words =
    text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  const characters = text.length;

  const sentences =
    text.trim() === ""
      ? 0
      : text.split(/[.!?]+/).filter((s) => s.trim() !== "").length;

  const paragraphs =
    text.trim() === ""
      ? 0
      : text.split(/\n+/).filter((p) => p.trim() !== "").length;

  const readingTime = (words / 200).toFixed(2);

  const uppercase = () => setText(text.toUpperCase());

  const lowercase = () => setText(text.toLowerCase());

  const removeSpaces = () =>
    setText(text.replace(/\s+/g, " ").trim());

  const clearText = () => setText("");

  const copyText = () => {
    navigator.clipboard.writeText(text);
    alert("Text Copied Successfully!");
  };

  const downloadText = () => {
    const element = document.createElement("a");
    const file = new Blob([text], {
      type: "text/plain",
    });

    element.href = URL.createObjectURL(file);
    element.download = "text.txt";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">

        <div className="header">
          <h1>Smart Text Analyzer</h1>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <p className="subtitle">
          Real-Time Word & Character Counter
        </p>

        <textarea
          placeholder="Enter your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="dashboard">

          <div className="card">
            <h2>{words}</h2>
            <p>Words</p>
          </div>

          <div className="card">
            <h2>{characters}</h2>
            <p>Characters</p>
          </div>

          <div className="card">
            <h2>{sentences}</h2>
            <p>Sentences</p>
          </div>

          <div className="card">
            <h2>{paragraphs}</h2>
            <p>Paragraphs</p>
          </div>

          <div className="card">
            <h2>{readingTime}</h2>
            <p>Reading Time</p>
          </div>

        </div>

        <div className="buttons">

          <button onClick={uppercase}>
            UPPERCASE
          </button>

          <button onClick={lowercase}>
            lowercase
          </button>

          <button onClick={removeSpaces}>
            Remove Spaces
          </button>

          <button onClick={copyText}>
            Copy
          </button>

          <button onClick={downloadText}>
            Download
          </button>

          <button onClick={clearText}>
            Clear
          </button>

        </div>
      </div>
    </div>
  );
}

export default App;
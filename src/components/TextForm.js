import React, { useState, useEffect, useRef } from 'react';
import { franc } from 'franc';
import { iso6393 } from 'iso-639-3';
import { FaUpload, FaDownload, FaCloudUploadAlt } from 'react-icons/fa';

export default function TextForm(props) {
  const [text, setText] = useState('');
  const [previousText, setPreviousText] = useState('');
  const [redoText, setRedoText] = useState('');
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [summaryFocused, setSummaryFocused] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isDragging, setIsDragging] = useState(false);




  const handleDownloadWithSummary = () => {
  const summaryText = 
`--- Text Summary ---
Words: ${getWordCount(text)}
Characters: ${text.length}
Sentences: ${getSentenceCount(text)}
Language: ${detectLanguage(text)}
Estimated Reading Time: ${getReadingTime(text)} minutes

--- Text Content ---
${text}`;

  const element = document.createElement("a");
  const file = new Blob([summaryText], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = "text_with_summary.txt";
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};


  // Reference for hidden file input
  const fileInputRef = useRef(null);

  // Handle file upload via hidden input
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const textFromFile = e.target.result;
        setText(textFromFile);
      };
      reader.readAsText(file);
    } else {
      alert('Please upload a valid .txt file');
    }
  };

  // Trigger hidden file input click
  const triggerFilePicker = () => {
    fileInputRef.current.click();
  };

  // Drag & Drop Handlers
  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file && file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const textFromFile = e.target.result;
        setText(textFromFile);
      };
      reader.readAsText(file);
    } else {
      alert('Please drop a valid .txt file');
    }
  };

  // Download current text content
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "edited_text.txt";
    document.body.appendChild(element); // Firefox fix
    element.click();
    document.body.removeChild(element);
  };

  // Dark mode effect on body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Text transformations and other handlers
  const handleUpClick = () => {
    setPreviousText(text);
    setRedoText('');
    setText(text.toUpperCase());
  };

  const handleLoClick = () => {
    setPreviousText(text);
    setRedoText('');
    setText(text.toLowerCase());
  };

  const handleClearClick = () => {
    setPreviousText(text);
    setRedoText('');
    setText('');
  };

  const handleExtraSpaces = () => {
    setPreviousText(text);
    setRedoText('');
    setText(text.replace(/\s+/g, ' ').trim());
  };

  const handleUndo = () => {
    if (!previousText) return;
    setRedoText(text);
    setText(previousText);
    setPreviousText('');
  };

  const handleRedo = () => {
    if (!redoText) return;
    setPreviousText(text);
    setText(redoText);
    setRedoText('');
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      speechSynthesis.speak(utterance);
    } else {
      alert("Sorry, your browser doesn't support text-to-speech.");
    }
  };

  const handleOnChange = (event) => setText(event.target.value);

  const handleFind = () => {
    if (findText.trim() === '') return;
    const regex = new RegExp(`\\b${findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g');
    const match = text.match(regex);
    alert(match ? `Found "${findText}" ${match.length} time(s)!` : `"${findText}" not found.`);
  };

  const handleReplace = () => {
    setPreviousText(text);
    setRedoText('');
    const regex = new RegExp(`\\b${findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g');
    setText(text.replace(regex, replaceText));
  };

  const detectLanguage = (inputText) => {
    if (!inputText.trim()) return "No text";
    if (inputText.trim().length < 20) return "English (likely)";
    const langCode = franc(inputText);
    if (langCode === 'und') return "Unknown";
    if (langCode === 'eng' || langCode.startsWith('en')) return "English";
    const languageEntry = iso6393.find(lang => lang.iso6393 === langCode);
    return languageEntry ? languageEntry.name : `Detected code: ${langCode}`;
  };

  const getSentenceCount = (inputText) => {
    if (inputText.trim().length === 0) return 0;
    return inputText.split(/[.!?]+/).filter(sentence => sentence.trim().length > 0).length;
  };

  const getWordCount = (inputText) => {
    return inputText.split(/\s+/).filter(word => word.length > 0).length;
  };

  const getReadingTime = (inputText) => (0.008 * getWordCount(inputText)).toFixed(2);

  const handleCopy = () => {
    const textArea = document.getElementById("my-box");
    textArea.select();
    navigator.clipboard.writeText(textArea.value);
  };

  return (
    <>
      <div className="container my-3">

        {/* Heading + Upload */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div
            className="d-inline-block p-3 rounded shadow-sm"
            style={{ backgroundColor: '#f4f3ff', borderLeft: '6px solid #5c4dff' }}
          >
            <h2 className="m-0" style={{ fontWeight: 'bold', color: '#5c4dff' }}>
              {props.heading}
            </h2>
          </div>

          <div
            className="d-inline-flex align-items-center p-3 rounded shadow-sm"
            onClick={triggerFilePicker}
            style={{
              backgroundColor: '#f4f3ff',
              borderLeft: '6px solid #5c4dff',
              cursor: 'pointer',
              gap: '10px',
              userSelect: 'none',
            }}
          >
            <FaUpload size={20} color="#5c4dff" />
            <span style={{ fontWeight: 'bold', color: '#5c4dff' }}>
              Or upload your text file
            </span>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".txt"
              style={{ display: 'none' }}
            />
          </div>
        </div>

        {/* Drag & Drop Container */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          style={{
            position: "relative",
            borderRadius: "8px",
            padding: "0.5rem",
            minHeight: "180px",
            cursor: "text",
            backgroundColor: isDragging ? "#f0e6ff" : darkMode ? "#1e1e1e" : "#fff",
            transition: "background-color 0.3s ease",
            marginBottom: "1rem",
            border: darkMode ? "1px solid #444" : "1px solid #ccc",
          }}
          tabIndex={0}
        >
          {/* Textarea */}
          <textarea
            id="my-box"
            className="form-control"
            value={text}
            onChange={handleOnChange}
            rows="8"
            style={{
              backgroundColor: "transparent",
              color: darkMode ? "#eee" : "#000",
              border: "none",
              resize: "none",
              outlineColor: "#b497f7",
              width: "100%",
              fontSize: "1rem",
              fontFamily: "inherit",
              lineHeight: "1.5",
              minHeight: "160px",
            }}
          />

          {/* Drag & Drop Overlay with icon + message */}
          {!text && !isDragging && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: darkMode ? "#888" : "#aaa",
                userSelect: "none",
                pointerEvents: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                fontSize: "1.1rem",
                fontWeight: "600",
                opacity: 0.7,
              }}
            >
              <FaCloudUploadAlt size={48} />
              <span>Drag & drop a text file here, or use upload</span>
            </div>
          )}

          {/* Dragging Indicator */}
          {isDragging && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: "#5c4dff",
                userSelect: "none",
                pointerEvents: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                fontSize: "1.2rem",
                fontWeight: "700",
                opacity: 0.9,
              }}
            >
              <FaCloudUploadAlt size={52} />
              <span>Drop your file now</span>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          <button className="btn btn-primary" onClick={handleUpClick}>Uppercase</button>
          <button className="btn btn-primary" onClick={handleLoClick}>Lowercase</button>
          <button className="btn btn-primary" onClick={handleClearClick}>Clear</button>
          <button className="btn btn-primary" onClick={handleExtraSpaces}>Remove Spaces</button>
          <button className="btn btn-success" onClick={handleSpeak}>Speak</button>
          <button className="btn btn-danger" onClick={() => window.speechSynthesis.cancel()}>Stop</button>
          <button className="btn btn-warning" onClick={handleUndo} disabled={!previousText}>Undo</button>
          <button className="btn btn-info" onClick={handleRedo} disabled={!redoText}>Redo</button>
          <button className="btn btn-info" onClick={handleCopy}>Copy</button>
          <button className={`btn ${darkMode ? 'btn-light' : 'btn-dark'}`} onClick={toggleDarkMode}>
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button className="btn btn-primary d-flex align-items-center gap-2" onClick={handleDownload}>
            <FaDownload />
            Download Text File
          </button>
        </div>

        {/* Find & Replace */}
        <div className="mb-3">
          {/* Find */}
{/* Find */}
<div className="d-flex flex-column flex-sm-row align-items-stretch gap-2 mb-2">
  <input
    type="text"
    className="form-control"
    placeholder="Find"
    value={findText}
    onChange={(e) => setFindText(e.target.value)}
  />
  <button
    className="btn btn-primary"
    style={{ minWidth: '100px' }}
    onClick={handleFind}
  >
    Find
  </button>
</div>

{/* Replace */}
<div className="d-flex flex-column flex-sm-row align-items-stretch gap-2">
  <input
    type="text"
    className="form-control"
    placeholder="Replace with"
    value={replaceText}
    onChange={(e) => setReplaceText(e.target.value)}
  />
  <button
    className="btn btn-primary"
    style={{ minWidth: '100px' }}
    onClick={handleReplace}
  >
    Replace
  </button>
</div>
        </div>
        {/* Summary Box */}
        <div
          className="container my-3"
          tabIndex={0}
          onFocus={() => setSummaryFocused(true)}
          onBlur={() => setSummaryFocused(false)}
          style={{
            display: 'flex',
            width: 'fit-content',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: summaryFocused
              ? '0 0 8px 2px rgba(180, 150, 247, 0.7)'
              : '0 0 5px rgba(0,0,0,0.1)',
            outline: summaryFocused ? '2px solid #b497f7' : 'none',
            cursor: 'text',
            userSelect: 'none',
            border: '1px solid #ccc'
          }}
        >
          <div
            style={{
              backgroundColor: '#f0f4f8',
              padding: '0.6rem 1.2rem',
              fontWeight: '700',
              color: '#333',
              borderRight: '1px solid #ccc',
              minWidth: '180px',
              textAlign: 'center',
            }}
          >
            Your text summary
          </div>
          <div
            style={{
              backgroundColor: '#e8f0fe',
              padding: '0.6rem 1.2rem',
              color: '#555',
              borderRight: '1px solid #ccc',
              minWidth: '220px',
              textAlign: 'center',
            }}
          >
            {getWordCount(text)} word(s) and {text.length} character(s)
          </div>
          <div
            style={{
              backgroundColor: '#f7e9d7',
              padding: '0.6rem 1.2rem',
              color: '#555',
              borderRight: '1px solid #ccc',
              minWidth: '160px',
              textAlign: 'center',
            }}
          >
            Language: {detectLanguage(text)}
          </div>
          <div
            style={{
              backgroundColor: '#fcf3d9',
              padding: '0.6rem 1.2rem',
              color: '#555',
              borderRight: '1px solid #ccc',
              minWidth: '160px',
              textAlign: 'center',
            }}
          >
            {getSentenceCount(text)} sentence(s)
          </div>
          <div
            style={{
              backgroundColor: '#e6f4ea',
              padding: '0.6rem 1.2rem',
              color: '#555',
              minWidth: '160px',
              textAlign: 'center',
            }}
          >
            {getReadingTime(text)} Minutes read
          </div>
          {/* Inside your summary container, after the reading time display */}
<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem' }}>
  
  <button
    onClick={handleDownloadWithSummary}
    style={{
      padding: '0.3rem 0.8rem',
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#5c4dff',
      backgroundColor: '#f0f4ff',
      border: '1px solid #5c4dff',
      borderRadius: '6px',
      cursor: 'pointer',
      userSelect: 'none',
      transition: 'background-color 0.3s ease',
      margin: '7px 0px 0px 11px',
    }}
    onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#d3dafc')}
    onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#f0f4ff')}
    title="Download text with summary"
  >
    <FaDownload />
    Download with Summary
  </button>
</div>

        </div>

        {/* Preview Section */}
        <div className="mb-5">
          <div
            className="d-inline-block p-3 rounded shadow-sm"
            style={{ backgroundColor: '#f4f3ff', borderLeft: '6px solid #5c4dff' }}
          >
            <h2 className="m-0" style={{ fontWeight: 'bold', color: '#5c4dff' }}>
              Preview
            </h2>
          </div>
        </div>
        <div className="container mb-5">
          <p>{text.length > 0 ? text : "Nothing to preview!"}</p>
        </div>

      </div>
    </>
  );
}

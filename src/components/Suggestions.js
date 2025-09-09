import React, { useState } from 'react';

export default function Suggestions() {
  const [suggestion, setSuggestion] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks for your suggestion: ${suggestion}`);
    setSuggestion('');
    // You can also add backend API call here to save suggestion
  };

  return (
    <div className="container my-5">
      {/* Heading inside a light-colored box */}
      <div
        className="p-3 mb-4 rounded"
        style={{
          backgroundColor: '#f8f9fa', // Bootstrap's light color
          borderLeft: '5px solid rgb(13, 110, 253)',
        }}
      >
        <h2 className="m-0" style={{ color: 'rgb(13, 110, 253)' }}>
          Give Your Suggestion
        </h2>
      </div>

      {/* Suggestion form */}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <textarea
            className="form-control"
            rows="5"
            placeholder="Type your suggestion here..."
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit Suggestion
        </button>
      </form>
    </div>
  );
}

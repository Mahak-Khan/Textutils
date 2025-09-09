import React, { useState } from 'react';
import { FaFont, FaHighlighter, FaBroom, FaUndo, FaRedo, FaSearch, FaLanguage, FaVolumeUp, FaStop, FaMoon } from 'react-icons/fa';

const features = [
  {
    id: 'uppercase',
    icon: <FaFont />,
    title: 'Convert to Uppercase',
    description: 'Transforms all the letters in your text to UPPERCASE for emphasis or formatting.'
  },
  {
    id: 'lowercase',
    icon: <FaFont />,
    title: 'Convert to Lowercase',
    description: 'Changes all letters to lowercase for standardization or tone.'
  },
  {
    id: 'clear',
    icon: <FaBroom />,
    title: 'Clear Text',
    description: 'Removes all input instantly, resetting your text area.'
  },
  {
    id: 'remove-spaces',
    icon: <FaHighlighter />,
    title: 'Remove Extra Spaces',
    description: 'Cleans up the text by removing unnecessary spaces between words.'
  },
  {
    id: 'speak',
    icon: <FaVolumeUp />,
    title: 'Speak Text',
    description: 'Uses browser speech synthesis to read your text aloud.'
  },
  {
    id: 'stop',
    icon: <FaStop />,
    title: 'Stop Speaking',
    description: 'Stops the ongoing speech synthesis.'
  },
  {
    id: 'undo',
    icon: <FaUndo />,
    title: 'Undo',
    description: 'Reverts your last text change.'
  },
  {
    id: 'redo',
    icon: <FaRedo />,
    title: 'Redo',
    description: 'Reapplies the change that was undone.'
  },
  {
    id: 'find-replace',
    icon: <FaSearch />,
    title: 'Find & Replace',
    description: 'Searches for specific words and replaces them as needed.'
  },
  {
    id: 'summary',
    icon: <FaLanguage />,
    title: 'Your Summary',
    description: 'Displays word/character count, language, sentence count, and estimated reading time.'
  },
  {
    id: 'dark-mode',
    icon: <FaMoon />,
    title: 'Dark Mode',
    description: 'Switches to a dark theme to reduce eye strain and improve readability at night.'
  }
];

export default function About() {
  const [openFeatureId, setOpenFeatureId] = useState(null);

  const toggleFeature = (id) => {
    setOpenFeatureId(openFeatureId === id ? null : id);
  };

  return (
    <div className="container my-5">
     <div
  className="p-3 mb-5 rounded shadow-sm"
  style={{
    backgroundColor: '#f4f3ff', // Light purple shade
    borderLeft: '6px solid #5c4dff',
  }}
>
  <h2
    className="text-center m-0"
    style={{ fontWeight: 'bold', color: '#5c4dff' }}
  >
    About TextUtils
  </h2>
</div>

      <div className="row">
        {features.map((feature) => (
          <div className="col-md-6 col-lg-4 mb-4" key={feature.id}>
            <div
              className="card shadow-sm h-100"
              style={{ cursor: 'pointer', transition: '0.3s' }}
              onClick={() => toggleFeature(feature.id)}
            >
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center">
                  <span style={{ fontSize: '1.5rem', marginRight: '10px', color: '#5c4dff' }}>
                    {feature.icon}
                  </span>
                  {feature.title}
                </h5>
                {openFeatureId === feature.id && (
                  <p className="card-text mt-2 text-secondary">
                    {feature.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

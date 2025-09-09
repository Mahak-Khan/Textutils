import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Footer from './components/Footer';
import About from './components/About';
import Suggestions from './components/Suggestions';  // new component

function App() {
  return (
    
    <Router>
      <Navbar title="TextUtils" />
      <div className="container my-3">
        <Routes>
          <Route path="/" element={<TextForm heading="Enter Text Below"/>} />
          <Route path="/about" element={<About />} />
          <Route path="/suggestions" element={<Suggestions />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;

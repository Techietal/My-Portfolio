import React, { useState, useEffect } from 'react';
import './Loader.css';

const Loader = ({ onFinished }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onFinished, 1000); // Wait for fade-out animation
    }, 2000); // Show loader for 2 seconds

    return () => clearTimeout(timer);
  }, [onFinished]);

  return (
    <div className={`loader-wrapper ${isExiting ? 'exit' : ''}`}>
      <div className="loader-content">
        <div className="loader-logo">
          SL<span>.</span>
        </div>
        <div className="loader-bar">
          <div className="loader-progress"></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;

import React, { useEffect, useState } from 'react';
import '../components/RotatingTitle.css'

const RotatingTitle = () => {
  const titles = ['LOGISTICS', 'SHIPPING', 'AIR'];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <div className="rotating-title-wrapper">
      <span className="msa-title">MSA&nbsp;</span>
      <div className="title-container">
        {titles.map((title, index) => (
          <span
            key={index}
            className={`title ${
              index === currentIndex ? 'visible' : 'hidden'
            }`}
          >
            {title}
          </span>
        ))}
      </div>
    </div>
  );
};

export default RotatingTitle;

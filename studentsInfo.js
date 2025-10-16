import React, { useState, useEffect } from 'react';

const StudentInfo = () => {
  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => {
      setIsWideScreen(window.innerWidth > 768);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const student = {
    name: "Jane Doe",
    age: 22,
    major: "Computer Science",
    university: "XYZ University",
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      {isWideScreen ? (
        <div style={{ display: 'flex', gap: 20 }}>
          <div><strong>Name:</strong> {student.name}</div>
          <div><strong>Age:</strong> {student.age}</div>
          <div><strong>Major:</strong> {student.major}</div>
          <div><strong>University:</strong> {student.university}</div>
        </div>
      ) : (
        <div style={{ display: 'block', lineHeight: '1.6' }}>
          <div><strong>Name:</strong> {student.name}</div>
          <div><strong>Age:</strong> {student.age}</div>
          <div><strong>Major:</strong> {student.major}</div>
          <div><strong>University:</strong> {student.university}</div>
        </div>
      )}
    </div>
  );
};

export default StudentInfo;

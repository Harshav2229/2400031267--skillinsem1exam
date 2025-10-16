import React, { useState, useEffect } from "react";

const ResponsiveComponent = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const student = {
    name: "John Doe",
    age: 21,
    course: "B.Tech - Computer Science",
    email: "john.doe@example.com",
  };

  const containerStyle = {
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    alignItems: isMobile ? "flex-start" : "center",
    justifyContent: "space-around",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    maxWidth: "600px",
    margin: "40px auto",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
  };

  const infoStyle = {
    margin: "10px",
    lineHeight: "1.6",
  };

  return (
    <div style={containerStyle}>
      <div style={infoStyle}>
        <h2>{student.name}</h2>
        <p><strong>Age:</strong> {student.age}</p>
        <p><strong>Course:</strong> {student.course}</p>
        <p><strong>Email:</strong> {student.email}</p>
      </div>
    </div>
  );
};

export default ResponsiveComponent;

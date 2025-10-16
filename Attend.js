import React, { useState } from "react";

function AttendanceTracker() {
  const students = ["Alice", "Bob", "Charlie", "David", "Emma"];
  const [presentCount, setPresentCount] = useState(0);
  const [attendance, setAttendance] = useState(
    new Array(students.length).fill(false)
  );

  const handleCheckboxChange = (index) => {
    const updatedAttendance = [...attendance];
    updatedAttendance[index] = !updatedAttendance[index];
    setAttendance(updatedAttendance);

    const count = updatedAttendance.filter((status) => status).length;
    setPresentCount(count);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>📋 Attendance Tracker</h2>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {students.map((student, index) => (
          <li key={index}>
            <label>
              <input
                type="checkbox"
                checked={attendance[index]}
                onChange={() => handleCheckboxChange(index)}
              />{" "}
              {student}
            </label>
          </li>
        ))}
      </ul>
      <h3>✅ Total Present: {presentCount}</h3>
    </div>
  );
}

export default AttendanceTracker;
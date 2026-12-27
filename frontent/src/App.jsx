
import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    getstudents();
  }, []);

  const getstudents = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/students/');
      console.log(response.data);
      setStudents(response.data.students);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  return (
    <div>
      {students.map((student) => (
        <div key={student.id}>
          <h1>{student.name}</h1>
          <p>{student.email}</p>
        </div>
      ))}
    </div>
  );
}

import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import studentsData from "./data/students.json";

function App() {

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 1200);

  }, []);

  const addStudent = (student) => {
    setStudents([...students, { id: Date.now(), ...student }]);
  };

  const updateStudent = (student) => {

    const updated = students.map((s) =>
      s.id === student.id ? student : s
    );

    setStudents(updated);
    setEditingStudent(null);
  };

  const deleteStudent = (id) => {

    if (window.confirm("Delete this student?")) {

      setStudents(students.filter((s) => s.id !== id));
    }
  };

  return (

    <div className="container">

      <h1 className="title">🎓 Student Management System</h1>

      <StudentForm
        addStudent={addStudent}
        editingStudent={editingStudent}
        updateStudent={updateStudent}
      />

      {loading ? (
        <div className="loader"></div>
      ) : (
        <StudentTable
          students={students}
          deleteStudent={deleteStudent}
          setEditingStudent={setEditingStudent}
        />
      )}

    </div>
  );
}

export default App;
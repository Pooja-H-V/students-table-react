import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function StudentTable({ students, deleteStudent, setEditingStudent }) {

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const exportExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(filteredStudents);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const data = new Blob([excelBuffer], {
      type: "application/octet-stream"
    });

    saveAs(data, "students.xlsx");
  };

  return (

    <div>

      <div className="tableHeader">

        <input
          className="search"
          placeholder="Search student..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="excelBtn" onClick={exportExcel}>
          Download Excel
        </button>

      </div>

      <p className="count">
        Total Students: {filteredStudents.length}
      </p>

      <table>

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {filteredStudents.map((student) => (

            <tr key={student.id}>

              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>

              <td>

                <button
                  className="editBtn"
                  onClick={() => setEditingStudent(student)}
                >
                  Edit
                </button>

                <button
                  className="deleteBtn"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;
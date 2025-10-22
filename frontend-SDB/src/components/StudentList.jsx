import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentList = ({ refresh, onEdit, showOnlySort }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortField, setSortField] = useState("id");
  const [sortOrder, setSortOrder] = useState("asc");

  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 5;

  const fetchStudents = () => {
    axios
      .get("http://localhost:8080/api/students")
      .then((response) => {
        setStudents(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching students:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchStudents();
  }, [refresh]);

  const sortedStudents = [...students].sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];

    if (typeof valA === "string") {
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
    }

    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      axios
        .delete(`http://localhost:8080/api/students/${id}`)
        .then(() => {
          alert("Student deleted successfully!");
          fetchStudents();
        })
        .catch((error) => console.error("Error deleting student:", error));
    }
  };

  if (loading) return <p>Loading students...</p>;
  
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = sortedStudents.slice(indexOfFirstStudent, indexOfLastStudent);

  const totalPages = Math.ceil(sortedStudents.length / studentsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div>
      {!showOnlySort && <h2 className="topic">Student List</h2>}

    
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => handleSort("id")}>Sort by ID</button>
        <button onClick={() => handleSort("firstname")}>Sort by First Name</button>
        <button onClick={() => handleSort("lastname")}>Sort by Last Name</button>
        <button onClick={() => handleSort("email")}>Sort by Email</button>
        <button onClick={() => handleSort("grade")}>Sort by Grade</button>
        <button onClick={() => handleSort("number")}>Sort by Phone</button>
        <button onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}>
          {sortOrder === "asc" ? "⬆ Asc" : "⬇ Desc"}
        </button>
      </div>

      {sortedStudents.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <>
          <table border="1" cellPadding="5" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>First</th>
                <th>Last</th>
                <th>Email</th>
                <th>Grade</th>
                <th>Phone</th>
                {!showOnlySort && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {currentStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.firstname}</td>
                  <td>{student.lastname}</td>
                  <td>{student.email}</td>
                  <td>{student.grade}</td>
                  <td>{student.number}</td>
                  {!showOnlySort && (
                    <td>
                      <button onClick={() => onEdit(student)}>Edit</button>
                      <button
                        onClick={() => handleDelete(student.id)}
                        style={{ marginLeft: "5px" }}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: "20px",marginLeft:"280px" }}>
            <button onClick={handlePrev} disabled={currentPage === 1}>
              ⬅ Previous
            </button>
            <span style={{ margin: "0 15px" }}>
              Page {currentPage} of {totalPages}
            </span>
            <button onClick={handleNext} disabled={currentPage === totalPages}>
              Next ➡
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default StudentList;


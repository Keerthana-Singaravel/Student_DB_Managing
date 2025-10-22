import React, { useState, useEffect } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import UpdateById from "./components/UpdateById";
import "./App.css";
import "./StudentForm.css"

function App() {
  const [currentView, setCurrentView] = useState("home");
  const [refresh, setRefresh] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error fetching students:", err));
  }, [refresh]);

  const handleStudentAddedOrUpdated = () => {
    setRefresh(!refresh);
    setCurrentView("home"); 
  };

//   const handleUpdate = () => {
//   if (!studentData) return;
//   updateStudentByFirstname(studentData.firstname, formData)
//     .then(() => onStudentAddedOrUpdated());
// };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setCurrentView("add");
  };

  const clearSelection = () => {
    setSelectedStudent(null);
    setCurrentView("home");
  };

  const totalStudents = students.length;

  return (
    <div className="con">
      <h1 className="title">🎓 Student Management System</h1>


      {currentView !== "home" && (
        <button 
          className="back-btn" 
          onClick={() => setCurrentView("home")} 
          style={{ marginBottom: "15px", position: "absolute", top: "20px", left: "20px" }}
        >
          ⬅ 
        </button>
      )}

      
      {currentView === "home" && (
        <div className="home-page">
          
          <div className="welcome-card">
            <h2>Welcome to Student Management System 🎓</h2> 
          </div>

          
          <div className="stats">
            <div className="stat-card">👥 <h3>{totalStudents}</h3><p>Total Students</p></div>
          </div>

          
          <div className="menu">
            <button className="menu-btn add" onClick={() => setCurrentView("add")} style={{marginLeft:"15px"}}>➕ Add Student</button>
            <button className="menu-btn view" onClick={() => setCurrentView("view")} style={{marginLeft:"15px"}}>👀 View Students</button>
            <button className="menu-btn update" onClick={() => setCurrentView("update")} style={{marginLeft:"15px"}}>✏️ Update Student</button>
            {/* <button className="menu-btn sort" onClick={() => setCurrentView("sort")}>↕ Sort Students</button> */}
          </div>

         
        </div>
      )}

      {currentView === "add" && (
        <div>
          <StudentForm
            onStudentAddedOrUpdated={handleStudentAddedOrUpdated}
            selectedStudent={selectedStudent}
            clearSelection={clearSelection}/>
        </div>
      )}

      {currentView === "view" && (
        <div>
          <StudentList refresh={refresh} onEdit={handleEdit} />
        </div>
      )}

     
      {currentView === "update" && (
        <div>
          <UpdateById
            onStudentAddedOrUpdated={handleStudentAddedOrUpdated}
            clearSelection={clearSelection}
          />
        </div>
      )}

      
      {currentView === "sort" && (
        <div>
          <h2>Sort Students</h2>
          <StudentList refresh={refresh} onEdit={handleEdit} showOnlySort />
        </div>
      )}
    </div>
  );
}

export default App;

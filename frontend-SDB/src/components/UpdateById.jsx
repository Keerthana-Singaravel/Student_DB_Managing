import React, { useState } from "react";
import axios from "axios";
import "../App.css"

const UpdateById = ({ onStudentAddedOrUpdated, clearSelection }) => {
  const [searchType, setSearchType] = useState("id"); // id or name
  const [searchValue, setSearchValue] = useState("");
  const [studentData, setStudentData] = useState(null);
  const [error, setError] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  const handleFetch = async () => {
    if (!searchValue.trim()) {
      alert(`Enter student ${searchType}`);
      return;
    }

    try {
      let response;
      if (searchType === "id") {
        response = await axios.get(`http://localhost:8080/api/students/${searchValue}`);
        setStudentData(response.data);
      } else if (searchType === "name") {
        response = await axios.get(`http://localhost:8080/api/students/search`, {
          params: { firstname: searchValue },
        });

        if (response.data.length === 0) {
          setError("No student found with this firstname");
          setStudentData(null);
          return;
        } else if (response.data.length > 1) {
          alert("Multiple students found, selecting first one");
        }
        setStudentData(response.data[0]);
      }
      setError("");
    } catch (err) {
      console.error("Fetch error:", err);
      setStudentData(null);
      setError("Student not found or invalid input");
    }
  };


  const validateField = (name, value) => {
    let message = "";

    if (!value.trim()) {
      message = `${name} is required`;
    } else {
      if (name === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) message = "Invalid email format";
      }
      if (name === "number") {
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(value))
          message = "Phone number should start from 6-9 & be 10 digits";
      }
      if (name === "grade") {
        const gr=/^[A-F]|O$/;
        if(!gr.test(value))
          message = "Grade must be A–F or O";
        
      }
    }

    return message;
  };


  const validateAll = () => {
    const fields = ["firstname", "lastname", "email", "grade", "number"];
    const newErrors = {};
    let isValid = true;

    fields.forEach((field) => {
      const msg = validateField(field, studentData[field] || "");
      if (msg) {
        newErrors[field] = msg;
        isValid = false;
      }
    });

    setValidationErrors(newErrors);
    return isValid;
  };


  const handleUpdate = async () => {
    if (!studentData) {
      alert("Fetch a student first!");
      return;
    }

    try {
      await axios.put(`http://localhost:8080/api/students/${studentData.id}`, studentData);
      alert("Student updated successfully!");
      onStudentAddedOrUpdated();
      setStudentData(null);
      setSearchValue("");
      clearSelection();
    } catch (err) {
      console.error("Update error:", err);
      alert("Update failed! Check console for details.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudentData({ ...studentData, [name]: value });


    const msg = validateField(name, value);
    setValidationErrors((prev) => ({ ...prev, [name]: msg }));
  };

  return (
    <div className="update-container">
      <h2>Update Student</h2>

      <div className="fetch-section">
        <select value={searchType} onChange={(e) => setSearchType(e.target.value)}>
          <option value="id">By ID</option>
          <option value="name">By Firstname</option>
        </select>

        <input
          type={searchType === "id" ? "number" : "text"}
          placeholder={`Enter student ${searchType}`}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <button onClick={handleFetch} style={{marginleft:"150px"}}>Fetch</button>
      </div>

      {error && <p className="error-text">{error}</p>}

  
      {studentData && (
        <div className="edit-section">
          {["firstname", "lastname", "email", "grade", "number"].map((field) => (
            <div key={field} className="form-group">
              <label>
                {field.charAt(0).toUpperCase() + field.slice(1).replace("number", "Phone Number")} :
              </label>
              
              <input
                type={field === "email" ? "email" : field === "number" ? "tel" : "text"}
                name={field}
                value={studentData[field]}
                onChange={handleChange}
              />
              {validationErrors[field] && (
                  <p className="error-text">{validationErrors[field]}</p>
                )}
            </div>
          ))}
          <button onClick={handleUpdate}>Update</button>
          <button
            onClick={() => {
              setStudentData(null);
              setSearchValue("");
              clearSelection();
              setValidationErrors({});
            }}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default UpdateById;

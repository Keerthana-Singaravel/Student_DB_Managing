import React, { useState, useEffect } from "react";
import axios from "axios";
import "../StudentForm.css";

const StudentForm = ({ onStudentAddedOrUpdated, selectedStudent, clearSelection }) => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    grade: "",
    number: "",
  });

  const [errors, setErrors] = useState({});
  const [searchName, setSearchName] = useState(""); 
  const [searchResults, setSearchResults] = useState([]); 
  const [autoSelectedStudent, setAutoSelectedStudent] = useState(null); 

  
  useEffect(() => {
    if (selectedStudent) {
      setFormData(selectedStudent);
      setErrors({});
      setAutoSelectedStudent(null);
    } else {
      resetForm();
    }
  }, [selectedStudent]);

  const resetForm = () => {
    setFormData({
      firstname: "",
      lastname: "",
      email: "",
      grade: "",
      number: "",
    });
    setErrors({});
    setAutoSelectedStudent(null);
  };

  
  const validateField = (name, value) => {
    let message = "";
    const trimmedValue = (value ?? "").toString().trim();

    switch (name) {
      case "firstname":
      case "lastname":
        if (!trimmedValue) {
          message = "This field is required";
        } else if (!/^[A-Za-z]+$/.test(trimmedValue)) {
          message = "Only alphabets are allowed";
        }
        break;

      case "email":
        if (!trimmedValue) {
          message = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
          message = "Invalid email format";
        }
        break;

      case "grade":
        if (!trimmedValue) {
          message = "Grade is required";
        } else if (!/^[A-F]|O$/.test(trimmedValue)) {
          message = "Grade must be A–F or O";
        }
        break;

      case "number":
        if (!trimmedValue) {
          message = "Phone number is required";
        } else if (!/^[6-9]\d{9}$/.test(trimmedValue)) {
          message = "Phone number must be 10 digits and start with 6–9";
        }
        break;

      default:
        break;
    }
    return message;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    
    let newErrors = {};
    Object.keys(formData).forEach((field) => {
      const errorMsg = validateField(field, formData[field]);
      if (errorMsg) newErrors[field] = errorMsg;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const studentToUpdate = selectedStudent || autoSelectedStudent;

    const apiCall = studentToUpdate
      ? axios.put(`http://localhost:8080/api/students/${studentToUpdate.id}`, formData)
      : axios.post("http://localhost:8080/api/students", formData);

    apiCall
      .then(() => {
        alert(studentToUpdate ? "Student updated successfully!" : "Student added successfully!");
        onStudentAddedOrUpdated();
        if (studentToUpdate) {
          clearSelection();
          setAutoSelectedStudent(null);
        } else resetForm();
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Operation failed!");
      });
  };

  
  const handleSearch = async () => {
    if (!searchName.trim()) {
      alert("Enter firstname to search");
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:8080/api/students/search`,
        { params: { firstname: searchName } }
      );

      if (response.data.length === 0) {
        alert("No student found with this firstname.");
        setSearchResults([]);
        setAutoSelectedStudent(null);
        resetForm();
      } else if (response.data.length === 1) {
        setFormData(response.data[0]);
        setAutoSelectedStudent(response.data[0]);
        setSearchResults(response.data);
      } else {
        alert("Multiple students found, selecting first one.");
        setFormData(response.data[0]);
        setAutoSelectedStudent(response.data[0]);
        setSearchResults(response.data);
      }
    } catch (error) {
      console.error("Search error:", error);
      alert("Search failed! Check console.");
    }
  };

  const handleUpdateByFirstname = async () => {
    if (!searchName.trim()) {
      alert("Enter firstname to update");
      return;
    }

    try {
      await axios.put(
        `http://localhost:8080/api/students/update-by-firstname/${searchName}`,
        formData
      );
      alert("Student updated by firstname successfully!");
      setSearchResults([]);
      setAutoSelectedStudent(null);
      onStudentAddedOrUpdated();
    } catch (error) {
      console.error("Update by firstname error:", error);
      alert("Update failed! Check console.");
    }
  };

  return (
    <div className="student-form-container">
      <h2>{selectedStudent || autoSelectedStudent ? "Edit Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit} noValidate>
        {["firstname", "lastname", "email", "grade", "number"].map((field) => (
          <div key={field} className="form-group">
            <label>
              {field.charAt(0).toUpperCase() + field.slice(1).replace("number", "Phone Number")} :
            </label>
            <br />
            <input
              type={field === "email" ? "email" : field === "number" ? "tel" : "text"}
              name={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={formData[field]}
              onChange={handleChange}
              className={errors[field] ? "error-input" : ""}
              required
            />
            <br />
            {errors[field] && <p className="error-text">{errors[field]}</p>}
          </div>
        ))}

        <button className="btn" type="submit">
          {selectedStudent || autoSelectedStudent ? "Update Student" : "Add Student"}
        </button>
        {(selectedStudent || autoSelectedStudent) && (
          <button type="button" onClick={clearSelection} className="btn cancel-btn">
            Cancel
          </button>
        )}
      </form>

      {/* 🔍 Search & Update by firstname */}
      {/* <div className="search-section">
        <h3>Search / Update by Firstname</h3>
        <input
          type="text"
          placeholder="Enter firstname"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={handleUpdateByFirstname}>Update by Firstname</button>

        {searchResults.length > 0 && (
          <ul>
            {searchResults.map((student) => (
              <li key={student.id}>
                {student.firstname} {student.lastname} - {student.email}
              </li>
            ))}
          </ul>
        )}
      </div> */}
    </div>
  );
};

export default StudentForm;

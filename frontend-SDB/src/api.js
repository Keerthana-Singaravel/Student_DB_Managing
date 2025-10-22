import axios from "axios";


const api = axios.create({
  baseURL: "http://localhost:8080/api/students",
  headers: { "Content-Type": "application/json" },
});



export const searchStudents = async (firstname) => {
  try {
    const response = await api.get(`/search?firstname=${firstname}`);
    return response.data;
  } catch (error) {
    console.error("Error searching students:", error.response?.data || error.message);
    return [];
  }
};


const updateStudentByFirstname = async (firstname, updatedData) => {
  try {
    const response = await api.put(`/update-by-firstname/${firstname}`, updatedData);
    console.log("Updated student:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error updating student:", error.response?.data || error.message);
    alert("Update failed: " + (error.response?.data?.message || error.message));
  }
};



export default api;
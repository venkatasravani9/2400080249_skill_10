import React, { useState } from "react";
import axios from "axios";

function AddStudent() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8080/students", student);
    alert("Student Added");
    window.location.reload();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Student</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br /><br />
      <input name="course" placeholder="Course" onChange={handleChange} /><br /><br />

      <button type="submit">Add Student</button>
    </form>
  );
}

export default AddStudent;
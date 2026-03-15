import React, { useState } from "react";
import "./StudentManager.css";

function StudentManager() {

const [students, setStudents] = useState([
{ id: "101", name: "Sravani", course: "CSE" },
{ id: "102", name: "Rahul", course: "ECE" },
{ id: "103", name: "Priya", course: "IT" },
{ id: "104", name: "Arjun", course: "MECH" },
{ id: "105", name: "Sneha", course: "CIVIL" }
]);

const [newStudent, setNewStudent] = useState({
id: "",
name: "",
course: ""
});

const handleChange = (e) => {
const { name, value } = e.target;
setNewStudent({
...newStudent,
[name]: value
});
};

const addStudent = () => {
setStudents([...students, newStudent]);

setNewStudent({
id: "",
name: "",
course: ""
});
};

const deleteStudent = (id) => {
const updatedStudents = students.filter(
(student) => student.id !== id
);
setStudents(updatedStudents);
};

return (
<div className="container">

<h2>Student Manager</h2>

<input
type="text"
name="id"
placeholder="Enter ID"
value={newStudent.id}
onChange={handleChange}
/>

<input
type="text"
name="name"
placeholder="Enter Name"
value={newStudent.name}
onChange={handleChange}
/>

<input
type="text"
name="course"
placeholder="Enter Course"
value={newStudent.course}
onChange={handleChange}
/>

<button onClick={addStudent}>Add Student</button>

{students.length === 0 ? (
<p>No students available</p>
) : (
<table>
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Course</th>
<th>Action</th>
</tr>
</thead>

<tbody>
{students.map((student) => (
<tr key={student.id}>
<td>{student.id}</td>
<td>{student.name}</td>
<td>{student.course}</td>
<td>
<button onClick={() => deleteStudent(student.id)}>
Delete
</button>
</td>
</tr>
))}
</tbody>

</table>
)}

</div>
);
}

export default StudentManager;
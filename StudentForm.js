import React, { useState } from "react";

function StudentForm() {
  const [student, setStudent] = useState({
    name: "",
    rollNo: "",
    department: "",
    email: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(student);
    alert("Student Added Successfully!");
  };

  return (
    <div>
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={student.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="rollNo"
          placeholder="Enter Roll Number"
          value={student.rollNo}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="department"
          placeholder="Enter Department"
          value={student.department}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={student.email}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default StudentForm;
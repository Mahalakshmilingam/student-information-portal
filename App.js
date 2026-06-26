import React from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";

function App() {
  return (
    <div>
      <h1>Student Information Portal</h1>

      <StudentForm />

      <hr />

      <StudentList />
    </div>
  );
}

export default App;
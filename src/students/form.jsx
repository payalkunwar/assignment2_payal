// import React from "react"

// function Form({isSubmitted}){
//     return(
//         <div>
//             <h1>Student Form</h1>
//             <input type="text" placeholder="Name"></input>
//             <br></br>
//             <br></br>
//             <input type="number" placeholder="age"></input>
//             <br></br>
//             <br></br>
//             <input type="text" placeholder="Course"></input>
//             <br></br>
//             <br></br>
//             <button>Submit</button>
//             {isSubmitted ? <p>You are logged in.</p> : <p>No data</p>}
//         </div>
//     )
// }

// export default Form

import React, { useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const addStudent = (e) => {
    e.preventDefault();
    if (name && age && course) {
      setStudents([...students, { name, age, course }]);
      setName("");
      setAge("");
      setCourse("");
    }
  };

  return (
    <div>
      <h2>Student List</h2>

      <form onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br></br>
        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <br></br>
        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <br></br>
        <button type="submit">Add</button>
      </form>

      {students.length === 0 ? (
        <p>No students added yet.</p>
      ) : (
        students.map((s, i) => (
          <div key={i}>
            <h3>{s.name}</h3>
            <p>Age: {s.age}</p>
            <p>Course: {s.course}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentList;

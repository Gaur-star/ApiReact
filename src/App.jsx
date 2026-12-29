import  React, { useEffect, useState } from "react";

function App(){
const[student, setStudent] = useState([]);
const[name, setName] = useState("");
const[email, setEmail] = useState("");

// GET API
// https://jsonplaceholder.typicode.com/users

const getstudent = async()=>{
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();
  setStudent(data);
};

useEffect( () => { getstudent(); }, []);

// POST API
const addStudent = async(e) => {
  e.preventDefault();

  const response = await fetch("https://jsonplaceholder.typicode.com/users",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({ name, email })
  });

  const data = await response.json();
  setStudent((prev) => [ ...prev, data]);
  setName("");
  setEmail("");
}


// DELETE API

const deleteStudent = async(id) => {
  await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,
    {method:"DELETE"}
  );
  
  setStudent((prev)=>prev.filter(
    (s) => s.id !== id
  ));
}

return(
  <div style={{padding:"30px"}}>
    <h1>Student Management</h1>

    <form onSubmit={addStudent}>
      <input 
      type="text"
      placeholder="Student Name"
      value={name}
      onChange={(e)=>setName(e.target.value)}
      required
      />
      <input 
      type="email"
      placeholder="Student Email"
      value={email}
      onChange={(e)=>setEmail(e.target.value)}
      required
      />
      <button type="submit">Add Student</button>
    </form>

    <h2>Student Lists</h2>
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
          { student.map( (student)=>(
            <tr key={student.id} >
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>
                <button onClick={ () => deleteStudent(student.id) } >Delete</button>          
              </td>
            </tr>
          ))};
      </tbody>
    </table>
  </div>
);





}


export default App;
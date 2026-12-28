import  React, { useEffect, useState } from "react";

function App(){
const[student, setStudent] = useState([]);
const[name, setName] = useState([]);
const[email, setEmail] = useState([]);

// GET API
// https://jsonplaceholder.typicode.com/users

const getstudent = async()=>{
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();
  setStudent(data);
};

useEffect( () => { getstudent(); }, []);

// POST API
const addSudent = async(e) => {
  e.preventDefault();

  const response = await fetch("https://jsonplaceholder.typicode.com/users",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({ name, email })
  });

  const data = await response.json();
  setStudent([ ...student, data]);
  setName();
  setEmail();
}


// DELETE API

const 





}


export default App;
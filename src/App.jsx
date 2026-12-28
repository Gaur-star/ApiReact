import { React, useEffect, useState } from "react";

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


}


export default App;
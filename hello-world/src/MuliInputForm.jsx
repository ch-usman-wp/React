import { useState } from "react";

export const MultiInputForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: ""
    });
    const handleForm = (e) =>{
        e.preventDefault();
        console.log(formData);
    }
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev)=>({
            ...prev,[name]: value
        }))
    }

  return (  
    <form onSubmit={handleForm}>
      <h2>React Multi Input Form</h2>
      <label htmlFor="name">Name</label>
      <input type="text" placeholder="Enter Name" name="name" 
      value={formData.name} onChange={handleChange}/>
      <br />
      <label htmlFor="email">Email</label>
      <input type="email" placeholder="Enter Email" name="email"
      value={formData.email} onChange={handleChange} />
      <br />
      <label htmlFor="age">Age</label>
      <input type="numer" placeholder="Enter age" name="age"
      value={formData.age} onChange={handleChange} />
      <br />
      <button type="submit">Submit</button>
    </form>
  )
}
import { useState } from "react"



export const SimpleForm=()=> {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, email);
  }

  return (
      <div>
        <form onSubmit={handleSubmit}>
          <h2>React Simple Form</h2>
          <label htmlFor="name">Name</label>
          <input type="text" placeholder="Enter Name" value={name}
          onChange={(e)=> setName(e.target.value)} />
          <br />
          <label htmlFor="emmail">Name</label>
          <input type="email" placeholder="Enter Email" value={email}
          onChange={(e)=> setEmail(e.target.value)} />
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
  )
}
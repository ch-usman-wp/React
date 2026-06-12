import { useState } from 'react'

export const BasicForm=()=> {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");



    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log("Name:", name);

        if(!name || !email){
            setError("Please fill in all fields");  
        }else{
            setError("");
            console.log("Email:", email);
            console.log("name:", name);
            alert("Form submitted successfully!");

        }
    }
    return (
        <div>
            <h2>React Basic Form</h2>
           <form onSubmit={handleSubmit}>
           <label htmlFor="name">Name</label>
            <input type="text" placeholder="Enter Name" name="name"
            value={name} onChange={(e)=>setName(e.target.value)}
            />
            <br />
            <label htmlFor="email">Email</label>
            <input type="email" placeholder="Enter Email" name="email"
            value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <br />
           {error && <p style={{color:"red"}}>{error}</p>}
            <br />
            <button type="submit">Submit</button>
            </form>
        </div>
    )
}
import {useState} from 'react'
export const UserProfile=()=>  {
  const [name, setName] = useState("Guest");
  const [age, setAge] = useState(18);
  return (
    <div>
      <h2>{name}</h2>
      <h2>{age}</h2>
      <button onClick={()=>setName("Usman")}>Name</button>
      <button onClick={()=>setAge(13)}>Age</button>
    </div>
  )
}


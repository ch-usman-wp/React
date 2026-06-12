import {useState, useEffect} from 'react'

export const Users = () => {
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(json => setUsers(json))
    })
  return (
    <div>
        <h2>Users List</h2>
        {users.map((u) => (
                <div key={u.id}>
                    <h3>{u.name}</h3>
                    <p>Email: {u.email}</p>
                    <p>Phone: {u.phone}</p>
                </div>
            ))
        }

    </div>
  )
}


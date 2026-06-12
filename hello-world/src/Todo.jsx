import {useState} from 'react'

export const Todo =()=> {
    const [newTodos, setNewTodos] = useState('');
    const [todos, setTodos] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(newTodos){
            setTodos([...todos, {text: newTodos, completed: false}]);
            setNewTodos('');
        }
        console.log(todos);
    }

    const handleDelete = (index) => {
        const newTodos = [...todos];
        newTodos[index].completed = !newTodos[index].completed;
        setTodos(newTodos);
    }


  return (
    <div>
        <h1>ToDo App</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='add new todo' 
            value={newTodos}
            onChange={(e)=> setNewTodos(e.target.value)}
            />
            <button type="submit">Add ToDo</button>
        </form>
        <ul>
            {todos.map((todo,index) =>{
                return <li key={index}> 
                <span style={{textDecoration:todo.completed ? 'line-through' : 'none'}}>{todo.text}</span>
                <button onClick={()=> handleDelete(index)}>Dalete</button>
                </li>
            })}
        </ul>
    </div>
  )
}


import { useReducer } from "react";


export const Form =()=> {
    function reducer(state, action){
        return {
            ...state,
            [action.name]: action.value
        }
    }
    const [formData, dispatch] = useReducer(reducer, {
        name: "",
        email: "",
        password: ""
    })
    function handleChnage(e){
        dispatch({
            name: e.target.name,
            value: e.target.value,
        })
    }
  return (
    <div>
        <form action="">
            <input type="text" placeholder="User Name" 
            name="name" 
            value={formData.name} onChange={handleChnage}/>
            <input type="email" placeholder="User email" value={formData.email} 
            name="email"
            onChange={handleChnage}/>
            <input type="password" placeholder="User Passowrd"
             name="password"
             value={formData.password }
             onChange={handleChnage}/>
        </form>
        {formData.name} <br />  
        {formData.email} <br />
        {formData.password} <br />
    </div>
  )
}


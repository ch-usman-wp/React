import { useState } from 'react'
import { Welcome } from './Welcome'
import Button from './Button'
import  {Hello}  from './Hello'
import './App.css'
import { UserDetails } from './UserDetails'
import {ProductList} from './ProductList'
import { NameList } from './NameList'
import { Contact } from './Contact'
import { NewsLetter } from './NewsLetter'
import { Counter } from './Counter'
import ToggleTex from './ToggleTex'
import LikeButton from './LikeButton'
import { UserProfile } from './UserProfile'
import { SimpleForm } from './SimpleForm'
import { MultiInputForm } from './MuliInputForm'
import { AdvanceForm } from './AdvanceForm'
import { BasicForm } from './BasicForm'
import { Todo } from './Todo'
import { UseEffect } from './UseEffect'
import { Timer } from './Timer'
import {WindowSizeTracker} from './WindowSizeTracker'
import { Users } from './Users'
import { Header } from './Header'


function App() {
  const [count, setCount] = useState(0)

  const hobbies =["cricket", "football", "hockey", "tennis", "badminton"]

  function message() {
    alert("Button clicked")
  }

  return (
    <>
      <Header/>
      {/* <Users />
      <WindowSizeTracker/>
      <Timer/>
      <UseEffect />
      <Todo />
      <BasicForm/>
      <br />
      <br />
      <br />
      <br />
      <AdvanceForm/>
      <br />
      <br />
      <br />
      <br />
      <br />
      <MultiInputForm />
      <br />
      <br />
      <hr />
      <SimpleForm/>
      <br />
      <br />
      <hr />
      <br />
      <UserProfile/>
      <LikeButton/>
      <ToggleTex/>
      <Counter/>
      <Contact/>
      <NewsLetter/>
      <hr />
      <NameList/>

      <ProductList/>
      <UserDetails name="usera True" isOnline={true}/>
      <UserDetails name="usera False" isOnline={false}/>
      <Hello name="Props example" age="25" />
      <Hello name="Props example" />
      <Hello hobbies={hobbies} />
      <h1>React course</h1>
      <Button label="Click button" handleClick={message} />
      <Welcome />
      <Button /> */}
    </>
  )
}

export default App 

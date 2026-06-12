import { Navbar } from "../auth-example/Navbar"
import { AuthProvider } from "../auth-example/AuthContext"

export const UseContex = () => {
  return (
    <div>
        <AuthProvider>
            <Navbar />
        </AuthProvider>
    </div>
  )
}




// import { createContext, useState } from "react"
// import { Toolbar } from "./Toolbar";

// // const ThemeContext = createContext();
// export const ThemeContext = createContext();

// export const UseContex = () => {

//     const [theme, setTheme] = useState('light');

//   return (
//     <div>
//         <ThemeContext.Provider value={{theme, setTheme}}>
//             <Toolbar/>
//         </ThemeContext.Provider>
//     </div>
//   )

  // function Toolbar() {
  //   return (
  //       <ThemeButton  />
  //   )
  // }
  // function ThemeButton() {
  //   const { theme, setTheme } = useContext(ThemeContext);

  //   return (
  //       <div>
  //           <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} 
  //           style={{
  //               backgroundColor: theme === 'light' ? 'white' : 'black',
  //               color: theme === 'light' ? 'black' : 'white',

  //           }}
  //           >Current Theme: {theme} </button>
  //       </div>
  //       )
  // }
 

// }


// old code simple 
// import { useContext, createContext } from "react"


// export const UseContex = () => {

//     const UserContext = createContext();
    

//     const user ={
//         name: "usamn",
//         role: "admin"
//     }
//   return (
//     <div>
//         <UserContext.Provider value={user}>
//             <Parent/>
//         </UserContext.Provider>
//     </div>
//   )

//   function Parent() {
//     const useName ="usman";
//     return (
//         <Child  />
//     )
//   }
//   function Child() {

//     return (
//         <div>
            
//             <GrandChild />
//         </div>
//         )
//   }
//   function GrandChild() {
//     const { name, role } = useContext(UserContext);

//     return <h1>grand This is my: {name} and role is. {role}</h1>
//   } 

// }


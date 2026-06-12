import { useContext } from "react";
import { AuthContext } from "../auth-example/AuthContext";

export const Navbar = () => {
  const { isLoggedin, login, logout } = useContext(AuthContext);


  return (
    <nav>
      {isLoggedin ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </nav>
  );
};
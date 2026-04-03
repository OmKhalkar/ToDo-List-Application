//import './App.css';
import { useState } from 'react';
import Login from "./Login";
import Signup from "./Signup";
import Todo from "./Todo";


function App() {
  const [user , setUser] = useState(null);
  const [view, setView] = useState("login");
   return(
    <div className="app-shell">
      {user ? (
        <Todo user={user} />
      ) : view === "login" ? (
        <Login setUser={setUser} goToSignup={() => setView("signup")} />
      ) : (
        <Signup goToLogin={() => setView("login")} />
      )}
    </div>
   );
}

export default App;

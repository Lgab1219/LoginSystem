import Register from './Register'
import Login from './Login'
import './App.css'
import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

function App() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) console.log("Error fetching user:", error.message);
      else setUser(data.user);
    };

    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.log("Error logging out:", error.message);
    } else {
      setUser(null); // clear user from state
      console.log("User logged out successfully");
    }
  };

  return (
    <>
      <div className='form-container'>
        <Register />
        <Login />

        <h2>
          Currently logged account:{" "}
          {user ? user.email : "No user logged in"}
        </h2>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </>
  )
}

export default App

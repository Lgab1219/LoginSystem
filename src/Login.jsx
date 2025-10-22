import { useState } from "react"
import { supabase } from "./supabaseClient"

function Login() {

    const [input, setInput] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInput({ ...input, [name]: value });
    };

    async function signInWithEmail(e) {
      e.preventDefault();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: input.email,
        password: input.password,
      })

      if (error) {
          window.alert("Error logging in: " + error.message);
      } else {
            window.alert("Login successful!");
      }
    }

    return (
    <>
      <form className='register-container' onSubmit={signInWithEmail}>
        <h1>Login</h1>
        <label htmlFor="email">Email</label>
        <input type="text" name="email" id="email" value={input.email} onChange={handleChange} />

        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" value={input.password} onChange={handleChange} />
        <button type="submit">Login</button>
      </form>
    </>
    )
}

export default Login
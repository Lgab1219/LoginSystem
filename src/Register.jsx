import { useState } from "react"
import { supabase } from "./supabaseClient"

function Register() {

    const [input, setInput] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInput({ ...input, [name]: value });
    };

    async function signUpNewUser(e) {
        e.preventDefault();

      const { data, error } = await supabase.auth.signUp({
        email: input.email,
        password: input.password,
      });

        if (error) {
            window.alert("Error signing up: " + error.message);
        } else {
            window.alert("Registration successful!");
        }
    }

    return (
    <>
      <form className='register-container' onSubmit={signUpNewUser}>
        <h1>Register</h1>
        <label htmlFor="email">Email</label>
        <input type="text" name="email" id="reg-email" value={input.email} onChange={handleChange} />

        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="reg-password" value={input.password} onChange={handleChange} />
        <button type="submit">Register</button>
      </form>
    </>
    )
}

export default Register
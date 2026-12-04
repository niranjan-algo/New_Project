import { useState } from "react";
function Login() {
const[email,setEmail]=useState("")
const[pass,setPass]=useState("")
const[logindata,setLogindata]=useState({
    email:"",
    pass:""
})
function handleChange(e){
        setLogindata({...logindata,
            [e.target.name]:e.target.value
})
}
const handleSubmit=(e)=>{
    e.preventDefault(e),
    console.log("Login data",logindata)
}

    return (
        <div>
        <form onSubmit={handleSubmit}>
        <h1>Login Page</h1>
        <label>Email:</label>
        <input name="email" type="email" required placeholder="Enter the Email" onChange={handleChange}/>
        <label>Password:</label>
        <input name="pass" type="password" required placeholder="Enter the Password" onChange={handleChange}/>
        <button type="submit">Login</button>
        </form>
        </div>
     );
}
export default Login;
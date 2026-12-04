import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();
const[Registerdata,SetRegisterdata]=useState({
    name:"",
    email:"",
    password:""
})
function handleSubmit(e){
    e.preventDefault(),
    console.log("Register Data",Registerdata)
    navigate("/login")
}
function handleChange(e){
     SetRegisterdata({...Registerdata,
        [e.target.name]:e.target.value
})
}
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <h1>Register Page</h1>
                <label>Name:</label>
                <input name="name" type="text" required placeholder="Enter your name:" onChange={handleChange}/>
                <label>Email:</label>
                <input name="email" type="email" required placeholder="Enter your email" onChange={handleChange}/>
                <label>Password:</label>
                <input name="password" type="password" required placeholder="Enter your password" onChange={handleChange}/>
                <button type="Submit">Register</button>
            </form>
        </div>
    );
}

export default Register;
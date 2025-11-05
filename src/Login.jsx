import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "./components/Header";

 function Login() {
  
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
     
  
  return (
 
 <>
 <Header/>
      
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow-lg" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Login</h3>
        <form >
          <div className="mb-3">
            <label>Enter Name</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Name"
              
              required
            />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              required
            />
          </div>
            <div className="d-flex justify-content-center">
              <button className="btn btn-danger ">Login</button>
    
         </div>    
             </form>
        <p className="text-center mt-3">
           <Link to="">Register</Link>
        </p>
      </div>
    </div>
    </>
  );
}
export default Login
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    username: "",
    email:"",
    password: "",
  });



  const Register = (e) => {
   
    const register = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = register.find(
      (item) => item.email === user.email
    );

    if (userExists) {
      alert("User with this email already exists!");
      return;
    }

    
    register.push(user);
    localStorage.setItem("users", JSON.stringify(register));

    alert("Registration Successful!");
    navigate("/");
  };

  return (
    <>

    <h3 className="text-center ">Register</h3>
    <div className="d-flex justify-content-center align-items-center  bg-light">
        
        <form onSubmit={Register}>
          <div className="mb-3">
            <label>Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label>Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              required
            />
          </div>
          <button className="btn btn-success w-100">Register</button>
           <p className="text-center mt-3">
          <Link to="/">Login</Link>
        </p>
        </form>
    </div>
    </>
  );
}




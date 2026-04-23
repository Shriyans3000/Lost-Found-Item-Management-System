import { useState } from "react";
import API from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login", form);
      localStorage.setItem("token", res.data.token);
      window.location = "/dashboard";
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h3 className="text-center mb-3">Login</h3>

        <form onSubmit={handleSubmit}>
          <input className="form-control mb-2" placeholder="Email"
            onChange={(e)=>setForm({...form,email:e.target.value})}/>

          <input className="form-control mb-3" type="password" placeholder="Password"
            onChange={(e)=>setForm({...form,password:e.target.value})}/>

          <button className="btn btn-primary w-100">Login</button>
        </form>

        <p className="text-center mt-3 text-primary" style={{cursor:"pointer"}}
           onClick={()=>window.location="/register"}>
          Register here
        </p>
      </div>
    </div>
  );
}
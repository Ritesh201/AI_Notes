import { useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function Login(){

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = async(e)=>{
    e.preventDefault();

    const res = await API.post("/auth/login",{
      email:email,
      password:password});
    localStorage.setItem("userId", res.data.userId);
    console.log('sddddddddd',res.data.userId);
    login(res.data.token);
    navigate("/dashboard");
  };

  return(
    <div className="flex items-center justify-center h-screen">

      <form onSubmit={handleSubmit} className="p-6 border rounded w-96">

        <h2 className="text-xl mb-4">Login</h2>

        <input
          placeholder="Email"
          className="border p-2 w-full mb-3"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button className="bg-blue-500 text-white p-2 w-full">
          Login
        </button>

      </form>

      <p className="mt-3 text-center">
        Don't have an account? 
        <Link to="/signup" className="text-blue-500 ml-1">
          Register
        </Link>
      </p>

    </div>
    
  );
}
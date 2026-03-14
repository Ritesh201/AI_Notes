import { useState } from "react";
import API from "../api/api";

export default function Signup(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = async(e)=>{
    e.preventDefault();

    await API.post("/auth/register",{email,password});

    alert("User created!");
  };

  return(
    <div className="flex items-center justify-center h-screen">

      <form onSubmit={handleSubmit} className="p-6 border rounded w-96">

        <h2 className="text-xl mb-4">Signup</h2>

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

        <button className="bg-green-500 text-white p-2 w-full">
          Signup
        </button>

      </form>

    </div>
  );
}
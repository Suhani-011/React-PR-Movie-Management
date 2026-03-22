import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async (e)=>{
    e.preventDefault();

    if(!email || !password){
      alert("All fields required");
      return;
    }

    try{

      const res = await API.get(`/users?email=${email}`);

      if(res.data.length === 0){
        alert("User not found");
        return;
      }

      const user = res.data[0];

      if(user.password !== password){
        alert("Wrong password");
        return;
      }

      localStorage.setItem("user", JSON.stringify(user));

      alert("Login successful");
      navigate("/dashboard");

    }catch(error){
      console.log(error);
      alert("Login failed");
    }
  };

  return (

    <div className="bg-gradient-to-br from-black via-zinc-900 to-purple-900 min-h-screen flex items-center justify-center">

      <div className="bg-zinc-950 p-10 rounded-xl w-96 shadow-xl border border-purple-700">

        <h2 className="text-white text-3xl font-semibold mb-6 text-center">
          Welcome Back
        </h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Email"
            className="w-full mb-4 p-3 bg-zinc-900 text-white rounded"
          />

          <input
            type="password"
            onChange={(e)=>setPassword(e.target.value)}
            placeholder="Password"
            className="w-full mb-6 p-3 bg-zinc-900 text-white rounded"
          />

          <button className="bg-purple-600 w-full py-3 rounded hover:bg-purple-700">
            Login
          </button>

        </form>

        <p className="text-gray-400 text-sm text-center mt-6">
          Don't have an account?
          <Link to="/signup" className="text-purple-400 ml-1">
            Sign Up
          </Link>
        </p>

      </div>

    </div>
  );
};

export default Login;
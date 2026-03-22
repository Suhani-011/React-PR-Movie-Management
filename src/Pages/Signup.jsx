import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate();

  const [user,setUser] = useState({
    name:"",
    email:"",
    password:""
  });

  const handleChange = (e) =>{
    setUser({...user,[e.target.name]:e.target.value});
  };

  const handleSignup = async (e) =>{
    e.preventDefault();

    if(!user.name || !user.email || !user.password){
      alert("All fields required");
      return;
    }

    try{

      const checkUser = await API.get(`/users?email=${user.email}`);

      if(checkUser.data.length > 0){
        alert("User already exists");
        return;
      }

      await API.post("/users", user);

      alert("Signup Successful");
      navigate("/login");

    }catch(err){
      console.log(err);
      alert("Signup failed (Check JSON server)");
    }
  };

  return (
    <div className="bg-gradient-to-br from-black via-zinc-900 to-purple-900 min-h-screen flex items-center justify-center">

      <div className="bg-zinc-950 p-10 rounded-xl w-96 shadow-xl border border-purple-700">

        <h2 className="text-white text-3xl font-semibold mb-6 text-center">
          Create Account
        </h2>

        <form onSubmit={handleSignup}>

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full mb-4 p-3 bg-zinc-900 text-white rounded focus:ring-2 focus:ring-purple-500"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full mb-4 p-3 bg-zinc-900 text-white rounded focus:ring-2 focus:ring-purple-500"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full mb-6 p-3 bg-zinc-900 text-white rounded focus:ring-2 focus:ring-purple-500"
          />

          <button className="bg-purple-600 w-full py-3 rounded hover:bg-purple-700">
            Sign Up
          </button>

        </form>

        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?
          <Link to="/login" className="text-purple-400 ml-1">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
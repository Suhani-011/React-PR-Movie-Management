import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const AddMovie = () => {

  const navigate = useNavigate();

  const [movie,setMovie] = useState({
    name:"",
    genre:"",
    rating:"",
    image:""
  });

  const handleChange = (e)=>{
    setMovie({...movie,[e.target.name]:e.target.value});
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const user = JSON.parse(localStorage.getItem("user"));

  const newMovie = {
    ...movie,
    userId: user.id
  };

  await API.post("/movies", newMovie);

  navigate("/dashboard");
};

  return(

  <div>
    <Navbar />
    <div className="bg-gradient-to-br from-black via-zinc-900 to-purple-900 min-h-screen flex items-center justify-center">

      <div className="bg-zinc-950 p-10 rounded-xl w-96 shadow-lg border border-purple-700">

        <h2 className="text-white text-2xl font-semibold mb-6 text-center">
          Add New Movie
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            placeholder="Movie Name"
            onChange={handleChange}
            className="w-full p-3 bg-zinc-900 text-white rounded outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            name="genre"
            placeholder="Genre"
            onChange={handleChange}
            className="w-full p-3 bg-zinc-900 text-white rounded outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            name="rating"
            placeholder="Rating"
            onChange={handleChange}
            className="w-full p-3 bg-zinc-900 text-white rounded outline-none focus:ring-2 focus:ring-purple-500"
          />

          <input
            name="image"
            placeholder="Poster Image URL"
            onChange={handleChange}
            className="w-full p-3 bg-zinc-900 text-white rounded outline-none focus:ring-2 focus:ring-purple-500"
          />

          <button
            type="submit"
            className="bg-purple-600 w-full py-3 rounded hover:bg-purple-700 font-medium"
          >
            Add Movie
          </button>

        </form>

      </div>

    </div>

  </div>
  )
}

export default AddMovie;
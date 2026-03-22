import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const Dashboard = () => {

  const [movies,setMovies] = useState([]);

  useEffect(() => {

  const user = JSON.parse(localStorage.getItem("user"));

  API.get(`/movies?userId=${user.id}`)
  .then((res)=>{
    setMovies(res.data);
  });

}, []);

  const handleDelete = async (id) => {

    try{
      await API.delete(`/movies/${id}`);
      setMovies(movies.filter(movie => movie.id !== id));
    }catch(err){
      console.log(err);
    }

  }

  return(

    <div className="bg-gradient-to-br from-black via-zinc-900 to-purple-900 min-h-screen text-white">
        <Navbar />

      <div className="flex justify-between items-center px-10 py-6">

        <h1 className="text-3xl font-bold text-purple-500">
          Movie Dashboard
        </h1>

        <Link
          to="/addmovie"
          className="bg-purple-600 px-5 py-2 rounded hover:bg-purple-700"
        >
          + Add Movie
        </Link>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-10 pb-10">

        {movies.map((movie)=>(

          <div
            key={movie.id}
            className="bg-zinc-950 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300 border border-purple-700"
          >

            <img
              src={movie.image}
              alt={movie.name}
              className="w-full h-64 object-cover"
            />

            <div className="p-4">

              <h2 className="text-lg font-semibold">
                {movie.name}
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                {movie.genre}
              </p>

              <p className="text-yellow-400 mt-2">
                ⭐ {movie.rating}
              </p>

              <div className="flex gap-3 mt-4">

                <Link
                  to={`/editmovie/${movie.id}`}
                  className="bg-purple-500 px-3 py-1 rounded text-black hover:bg-purple-600"
                >
                  Edit
                </Link>

                <button
                  onClick={()=>handleDelete(movie.id)}
                  className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  )
}

export default Dashboard;
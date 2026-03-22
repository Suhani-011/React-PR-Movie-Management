import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate, useParams } from "react-router-dom";

const EditMovie = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [movie,setMovie] = useState({
    name:"",
    genre:"",
    rating:"",
    image:""
  });

  useEffect(()=>{

    const fetchMovie = async () => {
      try{
        const res = await API.get(`/movies/${id}`);
        setMovie(res.data);
      }catch(err){
        console.log("Error fetching movie:",err);
      }
    };

    if(id){
      fetchMovie();
    }

  },[id]);

  const handleChange = (e)=>{
    setMovie({...movie,[e.target.name]:e.target.value});
  };

  const handleSubmit = async (e)=>{
    e.preventDefault();
    await API.put(`/movies/${id}`,movie);
    navigate("/dashboard");
  };

  return(

    <div className="bg-gradient-to-br from-black via-zinc-900 to-purple-900 min-h-screen flex items-center justify-center">

      <form
      onSubmit={handleSubmit}
      className="bg-zinc-950 p-10 rounded-xl w-96 space-y-4 border border-purple-700"
      >

        <h2 className="text-white text-2xl text-center">
          Edit Movie
        </h2>

        <input
        name="name"
        value={movie.name}
        onChange={handleChange}
        className="w-full p-3 bg-zinc-900 text-white rounded focus:ring-2 focus:ring-purple-500"
        placeholder="Movie Name"
        />

        <input
        name="genre"
        value={movie.genre}
        onChange={handleChange}
        className="w-full p-3 bg-zinc-900 text-white rounded focus:ring-2 focus:ring-purple-500"
        placeholder="Genre"
        />

        <input
        name="rating"
        value={movie.rating}
        onChange={handleChange}
        className="w-full p-3 bg-zinc-900 text-white rounded focus:ring-2 focus:ring-purple-500"
        placeholder="Rating"
        />

        <input
        name="image"
        value={movie.image}
        onChange={handleChange}
        className="w-full p-3 bg-zinc-900 text-white rounded focus:ring-2 focus:ring-purple-500"
        placeholder="Poster URL"
        />

        <button className="bg-purple-600 w-full py-3 rounded hover:bg-purple-700">
          Update Movie
        </button>

      </form>

    </div>

  );
};

export default EditMovie;
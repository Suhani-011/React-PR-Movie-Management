import { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";

const Home = () => {

  const [movies, setMovies] = useState([]);

  useEffect(() => {

    API.get("/movies")
    .then((res) => {
      setMovies(res.data);
    })
    .catch((err) => {
      console.log(err);
    });

  }, []);

  return (
    <div className="bg-gradient-to-br from-black via-zinc-900 to-purple-900 min-h-screen">

      <Navbar />
      <Banner />

      <div className="px-10 py-10">

        <h2 className="text-white text-2xl mb-6">
          Popular Movies
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}

        </div>

      </div>

    </div>
  );
};

export default Home;
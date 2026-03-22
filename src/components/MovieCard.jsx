const MovieCard = ({ movie }) => {
  return (
    <div className="bg-zinc-950 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition border border-purple-700">

      <img
        src={movie.image}
        alt={movie.name}
        className="w-full h-60 object-cover"
      />

      <div className="p-4">

        <h2 className="text-white text-lg font-semibold">
          {movie.name}
        </h2>

        <p className="text-gray-400 text-sm">
          {movie.genre}
        </p>

        <p className="text-yellow-400 mt-2">
          ⭐ {movie.rating}
        </p>

      </div>

    </div>
  );
};

export default MovieCard;
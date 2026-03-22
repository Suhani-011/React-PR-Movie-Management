const Banner = () => {
  return (
    <div
      className="h-[60vh] bg-cover bg-center flex items-center px-16"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1489599849927-2ee91cede3ba)"
      }}
    >
      <div className="text-white max-w-xl">

        <h1 className="text-5xl font-bold mb-4">
          Unlimited Movies
        </h1>

        <p className="text-gray-300 mb-6">
          Discover and manage your favorite movies in one place.
        </p>

        <button className="bg-purple-600 px-6 py-3 rounded hover:bg-purple-700">
          Explore Now
        </button>

      </div>
    </div>
  );
};

export default Banner;
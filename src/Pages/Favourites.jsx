import MovieCard from "../components/MovieCard";
const Favourites = ({favouriteMovies,setFavouriteMovies}) => {
    return (
<div className="mx-5 mt-5">
  
  <h1 className="font-bold text-xl mb-4">FAVOURITES</h1>

  
  {favouriteMovies.length === 0 ? (
    <p className="text-gray-500">
      No favourites yet. Like movies to add to favourites ❤️
    </p>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {favouriteMovies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          favouriteMovies={favouriteMovies}
          setFavouriteMovies={setFavouriteMovies}
        />
      ))}
    </div>
  )}
</div> );
}
 
export default Favourites;
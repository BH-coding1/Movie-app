import MovieCard from "../components/MovieCard";
const Favourites = ({favouriteMovies,setFavouriteMovies}) => {
    return (
  <>
      {favouriteMovies.length === 0 ? (
        <p>No favourites yet. Like movies to add to favourites ❤️</p>
      ) : (
        favouriteMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            favouriteMovies={favouriteMovies}
            setFavouriteMovies={setFavouriteMovies}
          />
        ))
      )}
    </> );
}
 
export default Favourites;
import { use } from "react";
import { useEffect,useState } from "react";
import FetchMovies from "../services/movie";
import MovieCard from "../components/MovieCard";
import Search from "../components/Search";

const Home = ({movies,setMovies,favouriteMovies,setFavouriteMovies}) => {
    const [isloading,setisloading] = useState(true)
    const [error,setError] = useState(null)
    
    const [search,setSearch] =useState('')
    const filteredMovies = movies.filter((movie) =>
  movie.title?.trim().toLowerCase().includes(search.toLowerCase())
);
    useEffect(()=>{
        const getMovies = async () =>{
            try {
                const data = await FetchMovies();
                setMovies(data.results)
                console.log(data.results)
            }catch(err){
                setError(err.message)
            }finally{
                setisloading(false)
            }
        }

        getMovies()
    },[])
    return ( 
    <div >
    <div >
        <Search search={search} onSearch={setSearch}/>
    </div>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5  justify-items-center mx-4 gap-6">
    
    {filteredMovies.map((movie)=>(
        <MovieCard setFavouriteMovies={setFavouriteMovies} favouriteMovies={favouriteMovies} key={movie.id} movie={movie} />
    ))}
     
    </div>
    </div> );
}
 
export default Home;
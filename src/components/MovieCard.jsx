import { useState } from "react";
import Favourites from "../Pages/Favourites";


const MovieCard = ({movie,setFavouriteMovies,favouriteMovies}) => {
    
    const isFavourate = favouriteMovies.some(fav=> fav.id === movie.id)
    const toggleLike = ()=>{
         
        if (isFavourate){
            const NewFavourites = favouriteMovies.filter((favourite)=> favourite.id !== movie.id)
            setFavouriteMovies(NewFavourites)
        }else{
            setFavouriteMovies([...favouriteMovies,movie])
        }
        


    }
  
    return ( 
    <div key={movie.id} >
        <button
        onClick={toggleLike} 
        className={`text-2xl ${isFavourate ? 'text-red-500' : 'text-gray-300'} cursor-pointer`}>
        ❤︎
        </button>
         <img src= {`https://image.tmdb.org/t/p/w500${movie.poster_path}`} className='h-auto w-80' /> 
        <p>{movie.title}</p>
        <p>{movie.release_date}</p>
        
    </div> );
}
 
export default MovieCard;
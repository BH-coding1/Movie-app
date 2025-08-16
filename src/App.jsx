import Navbar from './components/Navbar'
import { useState,useEffect } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router'
import Home from './Pages/Home'
import PageNotFound from './Pages/PageNotFound'
import Favourites from './Pages/Favourites'

function App() {
  const [count, setCount] = useState(0)
  const [movies,setMovies] = useState([])
  const [favouriteMovies,setFavouriteMovies] = useState([])

  return (
  <>
  <div><Navbar /></div>
    
    <main>
    <Routes>
      <Route path='/' element={<Home movies={movies} setMovies={setMovies} favouriteMovies={favouriteMovies} setFavouriteMovies={setFavouriteMovies}/>}/>
      <Route path='/favourites' element={<Favourites favouriteMovies={favouriteMovies}/>}/>
      <Route path='*' element={<PageNotFound/>}/>
    </Routes>
    </main>
    
  </>
  )
}

export default App;

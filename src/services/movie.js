const URL = import.meta.env.VITE_API_URL
const API_KEY = import.meta.env.VITE_API_KEY;
const options = {method: 'GET', headers: {accept: 'application/json'}};

const FetchMovies = async () => {
    const response = await fetch(`${URL}?api_key=${API_KEY}`)
    if(!response.ok) throw new Error('Failed to fetch data')
    return response.json()
    
}
export default FetchMovies; 
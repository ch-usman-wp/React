import {useState, useRef, useEffect} from 'react'
import { MovieList } from '../components/MovieList'

export const Home =()  => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const searchRef = useRef()

    const fetchMovies = async (query) => {
        const res = await fetch(`http://www.omdbapi.com/?apikey=422f3461&s=${query}`);
        const data = await res.json();
        // console.log(data);

        setMovies(data.Search || []);
        setLoading(false);

    }
    useEffect(()=>{
        fetchMovies("Avengers")
    },[])

    const searchHandle = (e) => {
        e.preventDefault();
        const query = searchRef.current.value.trim();
        if(query){
            fetchMovies(query);
        }
    }


  return (
    <div>
        <form onSubmit={searchHandle}>
            <input ref={searchRef} type="text" placeholder='Search Movie' />
            <button>Search</button>
        </form>
        {loading ? <p>Loading...</p> :<MovieList movies={movies}/>}
        
    </div>
  )
}


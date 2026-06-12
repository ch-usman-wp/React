import {useState, useRef, useEffect} from 'react'
import { useParams } from 'react-router-dom'

export const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchMovieDetail() {
      
        const res = await fetch(`http://www.omdbapi.com/?apikey=422f3461&i=${id}`);
        const data = await res.json();
        setMovie(data);
        console.log("movie detail", data);
     
    }

    fetchMovieDetail();
  }, [id]);
  if (!movie) {
    return <p>Loading...</p>;
  }

return (
<div>
  <div className='movieDetail'>
      <img alt={movie.Title} src={movie.Poster} width={300} />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <p>{movie.Plot}</p>
  </div>
</div>
)
}


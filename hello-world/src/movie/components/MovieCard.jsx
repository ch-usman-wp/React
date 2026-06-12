import { Link } from "react-router-dom"

export const MovieCard = ({movie}) => {
    // if(!movie) {
    //     return null;
    // }
    // alert("usman", movie)
  return (
    <div>
        <div className='movie-list'>
            <div className='movie-card'>
                <img alt={movie.Title} src={movie.Poster} width={300} />
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
                <Link to={`/movie/${movie.imdbID}`}>View Product</Link>

            </div>
            
        </div>
    </div>
  )
}


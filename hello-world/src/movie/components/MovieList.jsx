import {useState, useRef, useEffect} from 'react'
import { MovieCard } from './MovieCard'

export const MovieList =({movies})  => {
    if(movies.length === 0) {
        return <p>No movies found.</p>;
    }
    
  return (
    <div>
        
        <div className='movie-list'>
        {movies.map((movie) => (
            <MovieCard key={movie.imdbID}  movie={movie} />
        ))}
        </div>


    </div>
  )
}

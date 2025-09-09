import React from 'react'
import {useHistory} from 'react-router-dom'
import './index.css'

const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'
function getImage(path) {
  return path ? `${IMAGE_BASE}${path}` : '/placeholder.png'
}

export default function MovieCard({movie}) {
  const history = useHistory()

  return (
    <div className="movie-card">
      <img
        className="movie-poster"
        src={getImage(movie.poster_path)}
        alt={movie.title}
      />
      <div className="movie-body">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta">
          <span className="rating">⭐ {movie.vote_average ?? '—'}</span>
          <button
            className="details-btn"
            onClick={() => history.push(`/movie/${movie.id}`)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}

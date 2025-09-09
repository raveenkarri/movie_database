import React from 'react'
import MovieCard from '../MovieCard'
import './index.css'

export default function MovieGrid({movies}) {
  if (!movies || movies.length === 0)
    return <p className="empty">No movies to show.</p>

  return (
    <div className="grid">
      {movies.map(m => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  )
}

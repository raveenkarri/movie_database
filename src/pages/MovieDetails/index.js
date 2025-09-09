import React, {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import './index.css'

const API_KEY = process.env.REACT_APP_TMDB_API_KEY
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500'

function img(path) {
  return path ? `${IMAGE_BASE}${path}` : '/placeholder.png'
}

export default function MovieDetails() {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [credits, setCredits] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const details = fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`,
    ).then(r => r.json())
    const creditsReq = fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
    ).then(r => r.json())
    Promise.all([details, creditsReq])
      .then(([d, c]) => {
        setMovie(d)
        setCredits(c && c.cast ? c.cast : [])
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p className="page-empty">Loading...</p>
  if (!movie || movie.status_code === 34)
    return <p className="page-empty">Movie not found.</p>

  return (
    <div className="details-page">
      <div className="details-top">
        <img
          className="poster"
          src={img(movie.poster_path)}
          alt={movie.title}
        />
        <div className="meta">
          <h2>{movie.title}</h2>
          <p>
            <strong>Rating:</strong> {movie.vote_average ?? '—'}
          </p>
          <p>
            <strong>Duration:</strong>{' '}
            {movie.runtime ? `${movie.runtime} min` : '—'}
          </p>
          <p>
            <strong>Genres:</strong>{' '}
            {(movie.genres || []).map(g => g.name).join(', ') || '—'}
          </p>
          <p>
            <strong>Release:</strong> {movie.release_date || '—'}
          </p>
          <p className="overview">
            {movie.overview || 'No overview available.'}
          </p>
        </div>
      </div>

      <section className="cast-section">
        <h3>Cast</h3>
        {credits.length === 0 ? (
          <p className="page-empty">No cast info available.</p>
        ) : (
          <div className="cast-grid">
            {credits.slice(0, 24).map(c => (
              <div className="cast-card" key={c.credit_id || c.cast_id}>
                <img src={img(c.profile_path)} alt={c.name} />
                <p className="actor">{c.name}</p>
                <p className="character">as {c.character}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

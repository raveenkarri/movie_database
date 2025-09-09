import React, {useEffect, useState} from 'react'
import MovieGrid from '../../components/MovieGrid'
import Pagination from '../../components/Pagination'
import './index.css'

const API_KEY = process.env.REACT_APP_TMDB_API_KEY

export default function TopRated() {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetch(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`,
    )
      .then(r => r.json())
      .then(data => {
        setMovies(data.results || [])
        setTotalPages(Math.min(500, data.total_pages || 1))
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [page])

  return (
    <div className="page-container">
      <h2>Top Rated Movies</h2>
      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <MovieGrid movies={movies} />
      )}
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  )
}

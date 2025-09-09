import React, {useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'
import MovieGrid from '../../components/MovieGrid'
import Pagination from '../../components/Pagination'
import './index.css'

const API_KEY = process.env.REACT_APP_TMDB_API_KEY
function useQuery() {
  return new URLSearchParams(useLocation().search)
}

export default function SearchResults() {
  const q = useQuery().get('q') || ''
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!q) return
    setLoading(true)
    fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
        q,
      )}&page=${page}`,
    )
      .then(r => r.json())
      .then(data => {
        setMovies(data.results || [])
        setTotalPages(Math.min(500, data.total_pages || 1))
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [q, page])

  if (!q) return <p className="page-empty">Type something in the search box.</p>

  return (
    <div className="page-container">
      <h2>Search Results for "{q}"</h2>
      {loading ? (
        <p className="loading">Searching...</p>
      ) : (
        <MovieGrid movies={movies} />
      )}
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  )
}

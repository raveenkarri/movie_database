import React, {useEffect, useState} from 'react'
import MovieGrid from '../../components/MovieGrid'
import Pagination from '../../components/Pagination'
import './index.css'

const API_KEY = process.env.REACT_APP_TMDB_API_KEY

export default function Popular() {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const getMovies = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
        )
        const data = await response.json()
        setMovies(data.results || [])
        setTotalPages(Math.min(500, data.total_pages || 1))
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    getMovies()
  }, [page])

  return (
    <div className="page-container">
      
      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <MovieGrid movies={movies} />
      )}
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  )
}

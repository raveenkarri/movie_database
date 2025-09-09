import React, {useState} from 'react'
import {Link, useHistory} from 'react-router-dom'
import './index.css'

export default function Navbar() {
  const [q, setQ] = useState('')
  const history = useHistory()

  function submit(e) {
    e.preventDefault()
    const s = q.trim()
    if (!s) return
    history.push(`/search?q=${encodeURIComponent(s)}`)

    setQ('')
  }

  return (
    <nav className="nav">
      <h1>movieDB</h1>

      <div className="nav-left">
        <Link to="/" className="nav-link">
          Popular
        </Link>
        <Link to="/top-rated" className="nav-link">
          Top Rated
        </Link>
        <Link to="/upcoming" className="nav-link">
          Upcoming
        </Link>
      </div>

      <form className="nav-search" onSubmit={submit}>
        <input
          className="nav-input"
          placeholder="Search movies..."
          value={q}
          onChange={e => setQ(e.target.value)}
        />
        <button className="nav-btn" type="submit">
          Search
        </button>
      </form>
    </nav>
  )
}

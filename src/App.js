import React from 'react'
import {Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Popular from './pages/Popular'
import TopRated from './pages/TopRated'
import Upcoming from './pages/Upcoming'
import SearchResults from './pages/SearchResults'
import MovieDetails from './pages/MovieDetails'

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{paddingTop: 80}}>
        <Switch>
          <Route exact path="/" component={Popular} />
          <Route path="/top-rated" component={TopRated} />
          <Route path="/upcoming" component={Upcoming} />
          <Route path="/search" component={SearchResults} />
          <Route path="/movie/:id" component={MovieDetails} />
        </Switch>
      </main>
      <footer style={{textAlign: 'center', padding: 16, color: '#9aa5b1'}}>
        Built with ❤️ using TMDB API
      </footer>
    </div>
  )
}

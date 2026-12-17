import React from 'react'
import axios from 'axios'
import Movie from './Movie'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const MOVIE_URL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=ko-KR&sort_by=vote_average.desc&vote_count.gte=1000`
const IMG_URL = `https://image.tmdb.org/t/p/w342`
class App extends React.Component {
  state = {
    isLoading: true,
    movies: [],
  }

  getMovies = async () => {
    const {
      data: {results: movies },
    }= await axios.get(MOVIE_URL)
    // console.log(movies.data.results)
    this.setState({ movies, isLoading: false})
  }
  componentDidMount(){
    this.getMovies()
  }
  render(){
    const { isLoading, movies } = this.state
    return(
      <div>
          {isLoading
            ? `Loading...`
            : movies.map((movie) => {
              console.log(movie)
              return (
                <Movie
                  id={movie.id}
                  year={movie.release_date.slice(0,4)}
                  title = {movie.title}
                  summary = {movie.overview}
                  poster={IMG_URL + movie.poster_path}
                />
              )
              // return <Movie />
            })}
      </div>
    )
  }
}
export default App

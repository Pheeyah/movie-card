import React, { useState } from "react"
import MovieList from "./components/MovieList"
import Filter from "./components/Filter"
import AddMovie from "./components/AddMovie"

const App = () => {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending thriller",
      posterURL: "https://m.media-amazon.com/images/I/51s+7A3C7KL._AC_.jpg",
      rating: 5
    },
    {
      title: "The Dark Knight",
      description: "Batman faces the Joker",
      posterURL: "https://m.media-amazon.com/images/I/51EBqZ0tGML._AC_.jpg",
      rating: 5
    },
    {
      title: "Titanic",
      description: "A tragic love story on the Titanic",
      posterURL: "https://m.media-amazon.com/images/I/51o5b9A+z5L._AC_.jpg",
      rating: 4
    },
    {
      title: "Interstellar",
      description: "Exploring space and time",
      posterURL: "https://m.media-amazon.com/images/I/71nDq+4NSlL._AC_SY679_.jpg",
      rating: 5
    }
  ]);

  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState(0);

  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
      movie.rating >= searchRating
  );

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>My Movie App 🎬</h1>
      <AddMovie addMovie={addMovie} />
      <Filter
        searchTitle={searchTitle}
        setSearchTitle={setSearchTitle}
        searchRating={searchRating}
        setSearchRating={setSearchRating}
      />
      <MovieList movies={filteredMovies} />
    </div>
  )
}

export default App
import React from "react"

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card" style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", borderRadius: "5px", width: "200px" }}>
      <img src={movie.posterURL} alt={movie.title} style={{ width: "100%", borderRadius: "5px" }} />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <p>Rating: {movie.rating}⭐</p>
    </div>
  )
}

export default MovieCard
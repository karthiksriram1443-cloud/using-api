import React from "react";

function MovieCard({ movie, onSelect }) {
  return (
    <div onClick={() => onSelect(movie.imdbID)}>
      <img src={movie.Poster} alt={movie.Title} width="150" />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
    </div>
  );
}

export default MovieCard;
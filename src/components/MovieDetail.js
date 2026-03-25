import React from "react";

function MovieDetail({ movie }) {
  if (!movie) return null;

  return (
    <div>
      <h2>{movie.Title}</h2>
      <img src={movie.Poster} alt={movie.Title} />
      <p>Year: {movie.Year}</p>
      <p>Genre: {movie.Genre}</p>
      <p>Plot: {movie.Plot}</p>
    </div>
  );
}

export default MovieDetail;
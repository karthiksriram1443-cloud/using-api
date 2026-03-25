import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import { searchMovies, getMovieDetails } from "./services/api";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleSearch = async (query) => {
    const data = await searchMovies(query);
    setMovies(data.Search || []);
  };

  const handleSelect = async (id) => {
    const data = await getMovieDetails(id);
    setSelectedMovie(data);
  };

  return (
    <div>
      <h1>Movie Search App</h1>
      <SearchBar onSearch={handleSearch} />
      <MovieList movies={movies} onSelect={handleSelect} />
      <MovieDetail movie={selectedMovie} />
    </div>
  );
}

export default App;

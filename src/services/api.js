const API_KEY = "your_real_key_here";

export const searchMovies = async (query) => {
  const res = await fetch(
    `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
  );
  const data = await res.json();
  console.log(data); // 👈 ADD THIS
  return data;
};

export const getMovieDetails = async (id) => {
  const res = await fetch(
    `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
  );
  return res.json();
};
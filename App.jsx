import { useState } from "react";
import Navbar from "./Navbar.jsx";
import MovieList from "./MovieList";
import moviesData from "./movies.js"; // import movie data
import './App.css';


export default function App() {
  // State for all movies
  const [movies, setMovies] = useState(moviesData);

  // State for filters
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // State for new movie form
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  // Add new movie
  const handleAddMovie = () => {
    setMovies((prevMovies) => [
      ...prevMovies,
      { ...newMovie, id: prevMovies.length + 1, rating: parseFloat(newMovie.rating) },
    ]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  // Filter movies by title and rating
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <div className="App">
      <h1>Movie App</h1>

      {/* Filter Section */}
      <div className="filter">
        <input
          type="text"
          placeholder="Filter by title"
          value={titleFilter}
          onChange={(e) => setTitleFilter(e.target.value)}
        />
        <input
          type="number"
          min="0"
          max="10"
          step="0.1"
          placeholder="Min rating"
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
        />
      </div>

      {/* Add Movie Section */}
      <div className="add-movie">
        <input
          type="text"
          placeholder="Title"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={newMovie.description}
          onChange={(e) =>
            setNewMovie({ ...newMovie, description: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={(e) =>
            setNewMovie({ ...newMovie, posterURL: e.target.value })
          }
        />
        <input
          type="number"
          min="0"
          max="10"
          step="0.1"
          placeholder="Rating"
          value={newMovie.rating}
          onChange={(e) =>
            setNewMovie({ ...newMovie, rating: e.target.value })
          }
        />
        <button onClick={handleAddMovie}>Add Movie</button>
      </div>

      {/* Movie List */}
      <MovieList movies={filteredMovies} />
    </div>
  );
}
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import initialMovies from "./movies";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import NotFound from "./pages/NotFound";

function App() {
  // the state stays in App so the added movies and the filters are kept
  // when we go to a movie page and come back
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const addMovie = (movie) => {
    setMovies([...movies, { ...movie, id: Date.now() }]);
  };

  return (
    <div className="App">
      <Routes>
        <Route
          path="/"
          element={
            <Home
              movies={movies}
              onAdd={addMovie}
              titleFilter={titleFilter}
              ratingFilter={ratingFilter}
              onTitleChange={setTitleFilter}
              onRatingChange={setRatingFilter}
            />
          }
        />
        <Route path="/movies/:id" element={<MovieDetails movies={movies} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;

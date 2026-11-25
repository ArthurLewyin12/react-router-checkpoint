import React, { useState } from "react";
import { Add } from "iconsax-reactjs";
import MovieList from "../components/MovieList";
import Filter from "../components/Filter";
import AddMovie from "../components/AddMovie";

function Home({ movies, onAdd, titleFilter, ratingFilter, onTitleChange, onRatingChange }) {
  const [showForm, setShowForm] = useState(false);

  const handleAdd = (movie) => {
    onAdd(movie);
    setShowForm(false);
  };

  // movies whose title contains the search text and with at least the chosen rating
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.trim().toLowerCase()) && movie.rating >= ratingFilter
  );

  return (
    <>
      <header className="header">
        <div>
          <h1 className="site-title">Ciné-club</h1>
          <p className="site-subtitle">My favorite old movies. Click on a poster to watch the video.</p>
        </div>
        {!showForm && (
          <button className="button" onClick={() => setShowForm(true)}>
            <Add size={20} color="currentColor" variant="Linear" />
            Add a movie
          </button>
        )}
      </header>

      {showForm && <AddMovie onAdd={handleAdd} onCancel={() => setShowForm(false)} />}

      <Filter
        title={titleFilter}
        rating={ratingFilter}
        onTitleChange={onTitleChange}
        onRatingChange={onRatingChange}
      />

      <p className="count">
        {filteredMovies.length} {filteredMovies.length === 1 ? "movie" : "movies"}
      </p>

      <MovieList movies={filteredMovies} />
    </>
  );
}

export default Home;

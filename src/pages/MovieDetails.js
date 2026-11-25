import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "iconsax-reactjs";
import StarRating from "../components/StarRating";

function BackLink() {
  return (
    <Link to="/" className="back-link">
      <ArrowLeft size={18} color="currentColor" variant="Linear" />
      Back to the movies
    </Link>
  );
}

function MovieDetails({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => String(m.id) === id);

  // when we open a movie, we start at the top of the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!movie) {
    return (
      <div className="details">
        <BackLink />
        <p className="empty">This movie doesn't exist.</p>
      </div>
    );
  }

  const { title, year, description, posterURL, rating, trailerURL, videoType } = movie;

  return (
    <div className="details">
      <BackLink />

      <div className="details-top">
        {posterURL && <img className="details-poster" src={posterURL} alt={`Poster of ${title}`} />}
        <div>
          <h1 className="details-title">{title}</h1>
          {year && <p className="details-year">{year}</p>}
          <StarRating rating={rating} size={20} />
          <p className="details-description">{description}</p>
        </div>
      </div>

      <section className="trailer">
        <h2 className="trailer-title">{videoType || "Trailer"}</h2>
        {trailerURL ? (
          <div className="video-wrapper">
            <iframe src={trailerURL} title={`${title} - ${videoType || "trailer"}`} allowFullScreen />
          </div>
        ) : (
          <p className="empty">There is no video for this movie.</p>
        )}
      </section>
    </div>
  );
}

export default MovieDetails;

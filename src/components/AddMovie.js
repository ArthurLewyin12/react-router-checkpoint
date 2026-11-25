import React, { useState } from "react";

const emptyForm = { title: "", year: "", description: "", posterURL: "", trailerURL: "", rating: "3" };

// Form to add a new movie. It calls onAdd with the movie, then empties itself.
function AddMovie({ onAdd, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.trim() === "" || form.description.trim() === "") {
      setError("The title and the description are required.");
      return;
    }
    onAdd({
      title: form.title.trim(),
      year: form.year ? Number(form.year) : null,
      description: form.description.trim(),
      posterURL: form.posterURL.trim(),
      trailerURL: form.trailerURL.trim(),
      videoType: "Trailer",
      rating: Number(form.rating),
    });
    setForm(emptyForm);
    setError("");
  };

  return (
    <form className="add-movie" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="title">Title *</label>
        <input id="title" name="title" value={form.title} onChange={handleChange} />
      </div>
      <div className="field small">
        <label htmlFor="year">Year</label>
        <input id="year" name="year" type="number" min="1888" max="2100" value={form.year} onChange={handleChange} />
      </div>
      <div className="field small">
        <label htmlFor="rating">Rating</label>
        <select id="rating" name="rating" value={form.rating} onChange={handleChange}>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n} / 5
            </option>
          ))}
        </select>
      </div>
      <div className="field full">
        <label htmlFor="posterURL">Poster URL</label>
        <input
          id="posterURL"
          name="posterURL"
          type="url"
          placeholder="https://..."
          value={form.posterURL}
          onChange={handleChange}
        />
      </div>
      <div className="field full">
        <label htmlFor="trailerURL">Trailer (embed link)</label>
        <input
          id="trailerURL"
          name="trailerURL"
          type="url"
          placeholder="https://www.youtube.com/embed/..."
          value={form.trailerURL}
          onChange={handleChange}
        />
      </div>
      <div className="field full">
        <label htmlFor="description">Description *</label>
        <textarea id="description" name="description" rows="3" value={form.description} onChange={handleChange} />
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="button" className="button secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="button">
          Add the movie
        </button>
      </div>
    </form>
  );
}

export default AddMovie;

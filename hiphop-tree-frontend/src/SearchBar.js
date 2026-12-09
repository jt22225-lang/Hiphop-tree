import React, { useState } from 'react';

// Header search: Enter or the button runs onSearch (App's /api/search → fly to the first match).
// (The song-preview tip lives in the "i" popover.)
export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <div className="search-wrap hdr-search">
      <form className="search-form" role="search" aria-label="Search artists" onSubmit={handleSubmit}>
        <label htmlFor="artist-search" className="visually-hidden">Artist name</label>
        <input
          id="artist-search"
          className="search-input"
          type="text"
          placeholder="Search artist…"
          autoComplete="off"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        <button type="submit" className="search-btn" aria-label="Search" title="Search">
          <span aria-hidden="true">🔍</span>
        </button>
      </form>
    </div>
  );
}

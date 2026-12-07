import React, { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <div className="search-wrap">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-input"
          type="text"
          placeholder="Search artist…"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        <button type="submit" className="search-btn">🔍</button>
      </form>

      {/* ── Sonic Link discovery tooltip ── */}
      <span className="search-audio-tip" title="Thick, bright lines have a 30-second song preview attached: click one to play it">
        🎵 <span className="search-audio-tip__text">Tip: Thick, bright lines have a song preview you can play.</span>
      </span>
    </div>
  );
}

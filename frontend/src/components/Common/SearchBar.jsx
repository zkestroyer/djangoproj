import React, { useState, useEffect } from 'react';
import { MdSearch, MdClose } from 'react-icons/md';
import './SearchBar.css';

const SearchBar = ({ onSearch, placeholder = 'Search...', debounceTime = 300 }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, debounceTime);
    return () => clearTimeout(timer);
  }, [query, onSearch, debounceTime]);

  return (
    <div className="searchbar-container glass">
      <MdSearch className="search-icon" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />
      {query && (
        <button className="clear-btn" onClick={() => setQuery('')}>
          <MdClose />
        </button>
      )}
    </div>
  );
};

export default SearchBar;

import React from 'react';

function Header({ totalPosts, savedCount, showSavedOnly, onToggleSavedOnly }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">S&amp;S</div>
          <div>
            <p className="brand-eyebrow">Editorial Kitchen &amp; Recipe Journal</p>
            <h1>Saffron &amp; Salt</h1>
          </div>
        </div>

        <div className="header-actions">
          <span className="count-pill">{totalPosts} Stories</span>
          <button
            type="button"
            className={`bookmark-btn ${showSavedOnly ? 'active' : ''}`}
            onClick={onToggleSavedOnly}
          >
            {showSavedOnly ? 'Viewing Saved' : 'Saved'} ({savedCount})
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;

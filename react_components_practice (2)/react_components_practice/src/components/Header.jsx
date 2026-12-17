import React from 'react';
import Button from './Button';

function Header({ title, subtitle, activeCategory, categories, onSelectCategory, totalItems }) {
  return (
    <header className="site-header">
      <div className="header-top">
        <div>
          <h1>{title}</h1>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
        <div className="badge">
          Active Items: <strong>{totalItems}</strong>
        </div>
      </div>

      {Array.isArray(categories) && categories.length > 0 && (
        <nav className="filter-bar" aria-label="Category filter">
          {categories.map((cat) => (
            <Button
              key={cat}
              label={cat}
              variant={activeCategory === cat ? 'primary' : 'outline'}
              onClick={() => onSelectCategory(cat)}
            />
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;

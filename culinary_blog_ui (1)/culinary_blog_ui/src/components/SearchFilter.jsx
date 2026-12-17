import React from 'react';

function SearchFilter({
  searchQuery,
  onSearchChange,
  categories,
  activeCategory,
  onCategoryChange,
  dietFilter,
  onDietChange,
  sortBy,
  onSortChange,
}) {
  return (
    <section className="filter-card" aria-label="Search and filter food stories">
      <div className="filter-row">
        <div className="search-wrap">
          <input
            type="search"
            placeholder="Search recipes, chefs, ingredients, or tags..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search stories"
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-btn"
              onClick={() => onSearchChange('')}
            >
              Clear
            </button>
          )}
        </div>

        <div className="select-group">
          <label htmlFor="diet-select">Diet</label>
          <select
            id="diet-select"
            value={dietFilter}
            onChange={(e) => onDietChange(e.target.value)}
          >
            <option value="All">All Diets</option>
            <option value="Vegetarian">Vegetarian</option>
            <option value="Vegan">Vegan</option>
            <option value="Non-Veg">Non-Veg</option>
          </select>
        </div>

        <div className="select-group">
          <label htmlFor="sort-select">Sort</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="newest">Latest First</option>
            <option value="popular">Most Loved</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>
      </div>

      <div className="category-bar" role="tablist" aria-label="Food categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            className={`cat-pill ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}

export default SearchFilter;

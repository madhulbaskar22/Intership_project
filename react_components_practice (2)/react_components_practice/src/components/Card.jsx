import React from 'react';
import Button from './Button';

function Card({ id, title, category, description, likes, isFeatured, onLike, onDelete }) {
  return (
    <article className={`item-card ${isFeatured ? 'featured' : ''}`}>
      <div className="card-header">
        <span className="category-tag">{category}</span>
        {isFeatured && <span className="featured-tag">Featured</span>}
      </div>
      <h3>{title}</h3>
      <p className="card-desc">{description}</p>
      <div className="card-actions">
        <Button
          label={`Like (${likes})`}
          variant="primary"
          onClick={() => onLike(id)}
        />
        <Button
          label="Remove"
          variant="danger"
          onClick={() => onDelete(id)}
        />
      </div>
    </article>
  );
}

export default Card;

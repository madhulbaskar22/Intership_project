import React from 'react';

function BlogCard({ post, isSaved, likesCount, onToggleSave, onLike, onOpen }) {
  return (
    <article className="recipe-card">
      <div className="card-top-bar" style={{ backgroundColor: post.accent }} />
      <div className="card-content">
        <div className="card-meta">
          <span className="card-cat" style={{ color: post.accent }}>
            {post.category}
          </span>
          <span className="diet-badge">{post.dietTag}</span>
          <span className="read-meta">{post.readTime}</span>
        </div>

        <h2 className="card-title">{post.title}</h2>
        <p className="card-excerpt">{post.excerpt}</p>

        <div className="card-tags">
          {post.tags.map((tag) => (
            <span key={tag} className="tag-item">
              #{tag}
            </span>
          ))}
        </div>

        <div className="card-bottom">
          <div className="chef-row">
            <strong>{post.author}</strong>
            <span>{post.prepTime}</span>
          </div>

          <div className="card-actions">
            <button
              type="button"
              className="action-btn"
              onClick={() => onLike(post.id)}
            >
              Like ({likesCount})
            </button>
            <button
              type="button"
              className={`action-btn ${isSaved ? 'saved' : ''}`}
              onClick={() => onToggleSave(post.id)}
            >
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button
              type="button"
              className="primary-btn"
              onClick={() => onOpen(post)}
            >
              Read Story
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;

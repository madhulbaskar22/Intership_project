import React from 'react';

function ArticleModal({ post, likesCount, isSaved, onClose, onLike, onToggleSave }) {
  if (!post) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-banner" style={{ backgroundColor: post.accent }} />
        <div className="modal-inner">
          <div className="modal-top">
            <span className="card-cat" style={{ color: post.accent }}>
              {post.category} • {post.dietTag} • {post.prepTime}
            </span>
            <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
              ×
            </button>
          </div>

          <h2 className="modal-title">{post.title}</h2>
          <p className="modal-sub">
            By <strong>{post.author}</strong> • {post.date} • {post.readTime}
          </p>

          <p className="modal-story">{post.content}</p>

          {Array.isArray(post.highlights) && post.highlights.length > 0 && (
            <div className="highlights-box">
              <h3>Kitchen Notes</h3>
              <ul>
                {post.highlights.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="modal-footer">
            <button type="button" className="action-btn" onClick={() => onLike(post.id)}>
              Like ({likesCount})
            </button>
            <button
              type="button"
              className={`action-btn ${isSaved ? 'saved' : ''}`}
              onClick={() => onToggleSave(post.id)}
            >
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button type="button" className="primary-btn" onClick={onClose}>
              Done Reading
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArticleModal;

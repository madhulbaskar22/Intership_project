import React, { useState } from 'react';
import Button from './Button';

function Form({ categories, onAddItem }) {
  const defaultCat = categories && categories.length > 1 ? categories[1] : 'General';
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(defaultCat);
  const [description, setDescription] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError('Please enter both a title and description.');
      return;
    }
    setError('');
    onAddItem({
      title: title.trim(),
      category,
      description: description.trim(),
      isFeatured,
    });
    setTitle('');
    setDescription('');
    setIsFeatured(false);
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h2>Add New Component Item</h2>
      {error && <p className="form-error">{error}</p>}

      <div className="form-group">
        <label htmlFor="item-title">Title</label>
        <input
          id="item-title"
          type="text"
          placeholder="e.g., Reusable Modal Component"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="item-category">Category</label>
        <select
          id="item-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories
            .filter((c) => c !== 'All')
            .map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="item-desc">Description</label>
        <textarea
          id="item-desc"
          rows="3"
          placeholder="Describe how props and state are used..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={isFeatured}
          onChange={(e) => setIsFeatured(e.target.checked)}
        />
        <span>Mark as Featured</span>
      </label>

      <div className="form-submit">
        <Button type="submit" label="Add Card" variant="primary" />
      </div>
    </form>
  );
}

export default Form;

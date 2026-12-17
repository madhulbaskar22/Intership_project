import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';
import Form from './components/Form';

const INITIAL_ITEMS = [
  {
    id: 1,
    title: 'Header Component',
    category: 'Layout',
    description: 'Receives title, categories, and active filter via props and updates view dynamically.',
    likes: 4,
    isFeatured: true,
  },
  {
    id: 2,
    title: 'Card Component',
    category: 'UI',
    description: 'Displays dynamic card data and triggers parent state updates on Like or Remove.',
    likes: 7,
    isFeatured: false,
  },
  {
    id: 3,
    title: 'Form Component',
    category: 'Forms',
    description: 'Uses controlled inputs with useState to validate and append new cards.',
    likes: 5,
    isFeatured: true,
  },
  {
    id: 4,
    title: 'Button & Footer Components',
    category: 'UI',
    description: 'Reusable variant-driven button and dynamic footer with state reset action.',
    likes: 3,
    isFeatured: false,
  },
];

const CATEGORIES = ['All', 'Layout', 'UI', 'Forms'];

function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [activeCategory, setActiveCategory] = useState('All');

  const handleAddItem = (newItemData) => {
    const nextItem = {
      id: Date.now(),
      likes: 0,
      ...newItemData,
    };
    setItems((prev) => [nextItem, ...prev]);
  };

  const handleLike = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, likes: item.likes + 1 } : item
      )
    );
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetAll = () => {
    setItems(INITIAL_ITEMS);
    setActiveCategory('All');
  };

  const visibleItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div className="app-shell">
      <Header
        title="React Components Practice"
        subtitle="5 Reusable Components (Header, Footer, Card, Button, Form) with Props & State"
        activeCategory={activeCategory}
        categories={CATEGORIES}
        onSelectCategory={setActiveCategory}
        totalItems={visibleItems.length}
      />

      <main className="main-grid">
        <section className="form-panel">
          <Form categories={CATEGORIES} onAddItem={handleAddItem} />
        </section>

        <section className="cards-panel">
          <h2>Component Cards ({visibleItems.length})</h2>
          {visibleItems.length === 0 ? (
            <p className="empty-state">No cards match the selected filter.</p>
          ) : (
            <div className="card-grid">
              {visibleItems.map((item) => (
                <Card
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  category={item.category}
                  description={item.description}
                  likes={item.likes}
                  isFeatured={item.isFeatured}
                  onLike={handleLike}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer
        brandName="MERN Week 1 Lab"
        year={2026}
        onResetAll={handleResetAll}
      />
    </div>
  );
}

export default App;

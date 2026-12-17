import React, { useMemo, useState } from 'react';
import postsData from './data/posts.json';
import Header from './components/Header';
import SearchFilter from './components/SearchFilter';
import BlogCard from './components/BlogCard';
import ArticleModal from './components/ArticleModal';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [dietFilter, setDietFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [savedIds, setSavedIds] = useState([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [activePost, setActivePost] = useState(null);

  const [likesMap, setLikesMap] = useState(() =>
    postsData.reduce((acc, post) => {
      acc[post.id] = post.likes;
      return acc;
    }, {})
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(postsData.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = postsData.filter((post) => {
      const savedOk = !showSavedOnly || savedIds.includes(post.id);
      const catOk = activeCategory === 'All' || post.category === activeCategory;
      const dietOk = dietFilter === 'All' || post.dietTag === dietFilter;
      const searchOk =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));

      return savedOk && catOk && dietOk && searchOk;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'popular') {
        return (likesMap[b.id] ?? b.likes) - (likesMap[a.id] ?? a.likes);
      }
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.date) - new Date(a.date);
    });
  }, [searchQuery, activeCategory, dietFilter, sortBy, showSavedOnly, savedIds, likesMap]);

  const handleToggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleLike = (id) => {
    setLikesMap((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  };

  const handleResetAll = () => {
    setSearchQuery('');
    setActiveCategory('All');
    setDietFilter('All');
    setSortBy('newest');
    setShowSavedOnly(false);
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    activeCategory !== 'All' ||
    dietFilter !== 'All' ||
    showSavedOnly;

  return (
    <div className="app-wrapper">
      <Header
        totalPosts={postsData.length}
        savedCount={savedIds.length}
        showSavedOnly={showSavedOnly}
        onToggleSavedOnly={() => setShowSavedOnly((prev) => !prev)}
      />

      <main className="main-container">
        <SearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          dietFilter={dietFilter}
          onDietChange={setDietFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <div className="status-strip">
          <p>
            Showing <strong>{filteredPosts.length}</strong> of {postsData.length} culinary stories
          </p>
          {hasActiveFilters && (
            <button type="button" className="reset-btn" onClick={handleResetAll}>
              Reset filters
            </button>
          )}
        </div>

        {filteredPosts.length === 0 ? (
          <div className="empty-box">
            <h3>No matching stories found</h3>
            <p>Try another search keyword or reset your category and diet filters.</p>
            <button type="button" className="primary-btn" onClick={handleResetAll}>
              Show All Stories
            </button>
          </div>
        ) : (
          <section className="posts-grid" aria-label="Culinary stories">
            {filteredPosts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                isSaved={savedIds.includes(post.id)}
                likesCount={likesMap[post.id] ?? post.likes}
                onToggleSave={handleToggleSave}
                onLike={handleLike}
                onOpen={setActivePost}
              />
            ))}
          </section>
        )}
      </main>

      <ArticleModal
        post={activePost}
        likesCount={activePost ? likesMap[activePost.id] ?? activePost.likes : 0}
        isSaved={activePost ? savedIds.includes(activePost.id) : false}
        onClose={() => setActivePost(null)}
        onLike={handleLike}
        onToggleSave={handleToggleSave}
      />

      <Footer />
    </div>
  );
}

export default App;

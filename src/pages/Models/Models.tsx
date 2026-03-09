import { useState, useMemo } from 'react';
import { MOCK_MODELS, TASKS, LIBRARIES } from './mockData';
import { FilterSection } from './FilterSection';
import { ModelCard } from './ModelCard';
import { SearchIcon } from './icons';
import './Models.css';

type SortOption = 'trending' | 'downloads' | 'likes' | 'updated';

export function Models() {
  const [search, setSearch] = useState('');
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  const [selectedLibs, setSelectedLibs] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOption>('trending');

  function toggleTask(v: string) {
    setSelectedTasks((prev) =>
      prev.includes(v) ? prev.filter((t) => t !== v) : [...prev, v]
    );
  }

  function toggleLib(v: string) {
    setSelectedLibs((prev) =>
      prev.includes(v) ? prev.filter((l) => l !== v) : [...prev, v]
    );
  }

  const filtered = useMemo(() => {
    let result = [...MOCK_MODELS];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) || m.author.toLowerCase().includes(q)
      );
    }

    if (selectedTasks.length)
      result = result.filter((m) => selectedTasks.includes(m.task));
    if (selectedLibs.length)
      result = result.filter((m) => selectedLibs.includes(m.library));

    if (sort === 'downloads') result.sort((a, b) => b.downloads - a.downloads);
    if (sort === 'likes') result.sort((a, b) => b.likes - a.likes);

    return result;
  }, [search, selectedTasks, selectedLibs, sort]);

  const hasFilters = selectedTasks.length > 0 || selectedLibs.length > 0;

  return (
    <div className="models-page">
      <div className="models-topbar">
        <div className="models-search-wrap">
          <SearchIcon />
          <input
            className="models-search"
            type="text"
            placeholder="Filter by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="models-topbar-right">
          <span className="models-count">
            <strong>{filtered.length.toLocaleString()}</strong> models
          </span>
          <select
            className="models-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
          >
            <option value="trending">Trending</option>
            <option value="downloads">Most Downloads</option>
            <option value="likes">Most Likes</option>
            <option value="updated">Recently Updated</option>
          </select>
        </div>
      </div>

      <div className="models-layout">
        <aside className="models-sidebar">
          <FilterSection
            title="Tasks"
            options={TASKS}
            selected={selectedTasks}
            onToggle={toggleTask}
          />
          <hr className="filter-section__divider" />
          <FilterSection
            title="Libraries"
            options={LIBRARIES}
            selected={selectedLibs}
            onToggle={toggleLib}
          />
          {hasFilters && (
            <button
              className="reset-btn"
              onClick={() => {
                setSelectedTasks([]);
                setSelectedLibs([]);
              }}
            >
              Reset filters
            </button>
          )}
        </aside>

        <main className="models-main">
          {filtered.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
          {filtered.length === 0 && (
            <p className="no-results">No models match your filters.</p>
          )}
        </main>
      </div>
    </div>
  );
}

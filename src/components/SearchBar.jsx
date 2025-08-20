import React from "react";

function parseTags(value) {
  return value
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export default function SearchBar({ search, setSearch, filter, setFilter, projects }) {
  return (
    <div className="search-bar">
      {/* Text search: title + description */}
      <input
        type="text"
        placeholder="Пошук за назвою або описом..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Period filter */}
      <select
        value={filter.period}
        onChange={(e) => setFilter({ period: e.target.value })}
        title="Період"
      >
        <option value="all">Всі дати</option>
        <option value="day">На день</option>
        <option value="week">На тиждень</option>
        <option value="month">На місяць</option>
      </select>

      {/* Priority filter */}
      <select
        value={filter.priority}
        onChange={(e) => setFilter({ priority: e.target.value })}
        title="Пріоритет"
      >
        <option value="">Всі пріоритети</option>
        <option value="low">Низький</option>
        <option value="medium">Середній</option>
        <option value="high">Високий</option>
      </select>

      {/* Tags filter (comma-separated) */}
      <input
        type="text"
        placeholder="Теги (через кому)"
        value={filter.tags.join(", ")}
        onChange={(e) => setFilter({ tags: parseTags(e.target.value) })}
        title="Фільтр за тегами"
      />

      {/* Project filter */}
      <select
        value={filter.projectId}
        onChange={(e) => setFilter({ projectId: e.target.value })}
        title="Проєкт"
      >
        <option value="">Всі проєкти</option>
        {projects.map((p) => (
          <option key={p.id} value={String(p.id)}>
            {p.name}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={() => setFilter({ period: "all", tags: [], priority: "", projectId: "" })}
      >
        Скинути фільтри
      </button>
    </div>
  );
}
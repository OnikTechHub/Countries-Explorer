import { CloseIcon, SearchIcon } from './Icons'

export function SearchBar({
  search,
  onSearchChange,
  regions,
  selectedRegion,
  onRegionChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="toolbar">
      <div className="toolbar-row">
        <div className="search-box">
          <span className="search-icon">
            <SearchIcon size={18} />
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by country, capital, or code..."
            aria-label="Search countries"
          />
          {search && (
            <button
              type="button"
              className="clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <CloseIcon size={15} />
            </button>
          )}
        </div>

        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="sort-select"
          aria-label="Sort countries"
        >
          <option value="name-asc">Name (A–Z)</option>
          <option value="name-desc">Name (Z–A)</option>
          <option value="pop-desc">Population (High–Low)</option>
          <option value="pop-asc">Population (Low–High)</option>
        </select>
      </div>

      <div className="region-tabs" role="tablist" aria-label="Filter by region">
        {regions.map((region) => (
          <button
            key={region}
            type="button"
            role="tab"
            aria-selected={selectedRegion === region}
            className={`region-tab ${selectedRegion === region ? 'active' : ''}`}
            onClick={() => onRegionChange(region)}
          >
            {region}
          </button>
        ))}
      </div>
    </div>
  )
}

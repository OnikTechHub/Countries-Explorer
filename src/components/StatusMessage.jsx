import { AlertIcon, SearchIcon } from './Icons'

export function LoadingView() {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <h2>Loading countries...</h2>
      <p>Reading country records from countries.json</p>
    </div>
  )
}

export function EmptyView({ search, region, onReset }) {
  return (
    <div className="state-box" role="status">
      <div className="state-icon">
        <SearchIcon size={24} />
      </div>
      <h2>No countries found</h2>
      <p>
        {search
          ? `No countries matched "${search}"${region !== 'All' ? ` in ${region}` : ''}.`
          : `No countries found in ${region}.`}
      </p>
      <button type="button" className="btn-primary" onClick={onReset}>
        Reset filters
      </button>
    </div>
  )
}

export function ErrorView({ message, onRetry }) {
  return (
    <div className="state-box state-box-error" role="alert">
      <div className="state-icon state-icon-error">
        <AlertIcon size={24} />
      </div>
      <h2>Something went wrong</h2>
      <p>{message || 'Unable to load countries data.'}</p>
      <button type="button" className="btn-primary" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}

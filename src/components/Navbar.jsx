import { GlobeIcon } from './Icons'

export function Navbar({ totalCount, onHomeClick }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a
          href="/"
          className="brand"
          onClick={(e) => {
            e.preventDefault()
            onHomeClick()
          }}
        >
          <span className="brand-icon">
            <GlobeIcon size={20} />
          </span>
          <span className="brand-text">Countries Explorer</span>
        </a>

        {totalCount > 0 && (
          <span className="count-badge">{totalCount} countries</span>
        )}
      </div>
    </header>
  )
}

import { useState } from 'react'
import { formatNumber, getFlagUrl } from '../utils/format'

export function CountryCard({ country, onOpen }) {
  const [imgError, setImgError] = useState(false)
  const href = `/country/${country.code}`

  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    onOpen(href)
  }

  return (
    <a href={href} onClick={handleClick} className="country-card">
      <div className="card-flag">
        {!imgError ? (
          <img
            src={getFlagUrl(country.code, 640)}
            alt={`${country.name} flag`}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flag-fallback">{country.code}</div>
        )}
        <span className="region-tag">{country.region}</span>
      </div>

      <div className="card-body">
        <div className="card-title-row">
          <h2>{country.name}</h2>
          <span className="code-tag">{country.code}</span>
        </div>

        <dl className="card-info">
          <div>
            <dt>Capital</dt>
            <dd>{country.capital}</dd>
          </div>
          <div>
            <dt>Population</dt>
            <dd>{formatNumber(country.population)}</dd>
          </div>
          <div>
            <dt>Currency</dt>
            <dd>{country.currency}</dd>
          </div>
        </dl>
      </div>
    </a>
  )
}

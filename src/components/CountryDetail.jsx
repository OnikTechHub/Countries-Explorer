import { useState } from 'react'
import { formatNumber, getFlagUrl } from '../utils/format'
import { CountryCard } from './CountryCard'
import { ArrowLeftIcon } from './Icons'

export function CountryDetail({ country, allCountries, onNavigate }) {
  const [imgError, setImgError] = useState(false)

  if (!country) {
    return (
      <div className="detail-page">
        <button type="button" className="back-btn" onClick={() => onNavigate('/')}>
          <ArrowLeftIcon size={17} />
          <span>Back</span>
        </button>

        <div className="state-box">
          <h2>Country not found</h2>
          <p>The requested country does not exist in countries.json.</p>
          <button type="button" className="btn-primary" onClick={() => onNavigate('/')}>
            Go home
          </button>
        </div>
      </div>
    )
  }

  const sameRegion = allCountries
    .filter((item) => item.region === country.region && item.code !== country.code)
    .slice(0, 3)

  return (
    <div className="detail-page">
      <button type="button" className="back-btn" onClick={() => onNavigate('/')}>
        <ArrowLeftIcon size={17} />
        <span>Back to countries</span>
      </button>

      <article className="detail-card">
        <div className="detail-flag">
          {!imgError ? (
            <img
              src={getFlagUrl(country.code, 1280)}
              alt={`${country.name} flag`}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flag-fallback flag-fallback-lg">{country.code}</div>
          )}
        </div>

        <div className="detail-content">
          <div className="detail-header">
            <div>
              <h1>{country.name}</h1>
              <p className="detail-subtitle">
                {country.capital} · {country.region}
              </p>
            </div>
            <span className="code-pill">{country.code}</span>
          </div>

          <p className="detail-description">
            {country.name} is located in {country.region} with {country.capital} as
            its capital city. It has a population of {formatNumber(country.population)} and
            uses {country.currency} as its currency.
          </p>

          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-label">Capital</span>
              <strong className="stat-value">{country.capital}</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Population</span>
              <strong className="stat-value">{formatNumber(country.population)}</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Region</span>
              <strong className="stat-value">{country.region}</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Currency</span>
              <strong className="stat-value">{country.currency}</strong>
            </div>
          </div>
        </div>
      </article>

      {sameRegion.length > 0 && (
        <section className="related-block">
          <h3>More in {country.region}</h3>
          <div className="countries-grid">
            {sameRegion.map((item) => (
              <CountryCard key={item.code} country={item} onOpen={onNavigate} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

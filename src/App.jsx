import { useMemo, useState } from 'react'
import { CountryCard } from './components/CountryCard'
import { CountryDetail } from './components/CountryDetail'
import { Navbar } from './components/Navbar'
import { SearchBar } from './components/SearchBar'
import { EmptyView, ErrorView, LoadingView } from './components/StatusMessage'
import { useCountries } from './hooks/useCountries'
import { useRouter } from './hooks/useRouter'
import './App.css'

function App() {
  const { countries, loading, error, retry } = useCountries()
  const { countryCode, navigate } = useRouter()

  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')
  const [sortBy, setSortBy] = useState('name-asc')

  const regions = useMemo(() => {
    const list = Array.from(new Set(countries.map((c) => c.region).filter(Boolean)))
    list.sort()
    return ['All', ...list]
  }, [countries])

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase()

    const list = countries.filter((country) => {
      if (region !== 'All' && country.region !== region) {
        return false
      }
      if (!q) return true

      return (
        country.name.toLowerCase().includes(q) ||
        country.capital.toLowerCase().includes(q) ||
        country.code.toLowerCase().includes(q) ||
        country.region.toLowerCase().includes(q) ||
        country.currency.toLowerCase().includes(q)
      )
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name)
      if (sortBy === 'pop-desc') return b.population - a.population
      if (sortBy === 'pop-asc') return a.population - b.population
      return a.name.localeCompare(b.name)
    })
  }, [countries, search, region, sortBy])

  const activeCountry = useMemo(() => {
    if (!countryCode) return null
    return countries.find((c) => c.code.toUpperCase() === countryCode) || null
  }, [countries, countryCode])

  const handleReset = () => {
    setSearch('')
    setRegion('All')
  }

  return (
    <div className="app">
      <Navbar
        totalCount={countries.length}
        onHomeClick={() => navigate('/')}
      />

      <main className="container">
        {countryCode ? (
          loading ? (
            <LoadingView />
          ) : error ? (
            <ErrorView message={error} onRetry={retry} />
          ) : (
            <CountryDetail
              key={countryCode}
              country={activeCountry}
              allCountries={countries}
              onNavigate={navigate}
            />
          )
        ) : (
          <>
            <SearchBar
              search={search}
              onSearchChange={setSearch}
              regions={regions}
              selectedRegion={region}
              onRegionChange={setRegion}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />

            {loading ? (
              <LoadingView />
            ) : error ? (
              <ErrorView message={error} onRetry={retry} />
            ) : filteredCountries.length === 0 ? (
              <EmptyView search={search} region={region} onReset={handleReset} />
            ) : (
              <>
                <p className="results-info">
                  Showing {filteredCountries.length} of {countries.length} countries
                </p>
                <div className="countries-grid">
                  {filteredCountries.map((country) => (
                    <CountryCard
                      key={country.code}
                      country={country}
                      onOpen={navigate}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default App

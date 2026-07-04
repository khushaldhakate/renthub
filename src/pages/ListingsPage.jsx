import { useMemo, useState } from 'react'
import { FiFilter, FiMapPin, FiSearch, FiSliders, FiTrendingUp } from 'react-icons/fi'
import equipment from '../data/equipment'
import categories from '../data/categories'
import EquipmentCard from '../components/EquipmentCard'
import Badge from '../components/Badge'
import Button from '../components/Button'

const sortOptions = [
  { label: 'Recommended', value: 'recommended' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Rating', value: 'rating' },
]

export default function ListingsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const [sort, setSort] = useState('recommended')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    return equipment
      .filter((item) => {
        const query = search.toLowerCase()
        return (
          (!query || item.name.toLowerCase().includes(query) || item.brand.toLowerCase().includes(query)) &&
          (!category || item.categorySlug === category) &&
          (!location || item.location.toLowerCase().includes(location.toLowerCase()))
        )
      })
      .sort((a, b) => {
        if (sort === 'price_asc') return a.pricePerDay - b.pricePerDay
        if (sort === 'price_desc') return b.pricePerDay - a.pricePerDay
        if (sort === 'rating') return b.rating - a.rating
        return b.reviewCount - a.reviewCount
      })
  }, [search, category, location, sort])

  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Equipment marketplace</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Explore top rental gear across categories.</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Items {filtered.length}</Badge>
            <Button variant="secondary" className="inline-flex items-center gap-2 px-4 py-3" onClick={() => setShowFilters((value) => !value)}>
              <FiFilter /> Filters
            </Button>
          </div>
        </div>

        <div className={`mt-8 grid gap-4 ${showFilters ? 'grid-cols-1' : 'grid-cols-1'} `}>
          <div className="grid gap-4 md:grid-cols-[1.5fr_1fr_1fr]">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Search</label>
              <div className="mt-3 flex items-center gap-3 rounded-3xl bg-white px-4 py-3 dark:bg-slate-950">
                <FiSearch className="text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search gear, brand, or category"
                  className="w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Location</label>
              <div className="mt-3 flex items-center gap-3 rounded-3xl bg-white px-4 py-3 dark:bg-slate-950">
                <FiMapPin className="text-slate-400" />
                <input
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="Search location"
                  className="w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Sort by</label>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Categories</p>
              <div className="mt-4 grid gap-3">
                {categories.slice(0, 6).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(category === cat.slug ? '' : cat.slug)}
                    className={`w-full rounded-3xl px-4 py-3 text-left text-sm font-medium transition ${
                      category === cat.slug
                        ? 'bg-brand-600 text-white'
                        : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Availability</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {['Available', 'Booked', 'Any'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Price range</p>
              <div className="mt-4 overflow-hidden rounded-3xl bg-white p-4 dark:bg-slate-950">
                <div className="mb-3 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>₹20</span>
                  <span>₹250</span>
                </div>
                <input type="range" min="0" max="250" className="w-full accent-brand-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-5 rounded-[36px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Quick filters</h2>
          <div className="grid gap-3">
            {['Top rated', 'Budget friendly', 'Near you', 'High demand'].map((filter) => (
              <button key={filter} type="button" className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="xl:col-span-2 space-y-6">
          {filtered.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((item) => (
                <EquipmentCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-[32px] border border-dashed border-slate-300/80 bg-white p-12 text-center text-slate-500 shadow-soft dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
              <p className="text-lg font-semibold">No items match your filters</p>
              <p className="mt-3">Try broadening your search or clearing the filters.</p>
              <Button variant="primary" onClick={() => { setSearch(''); setCategory(''); setLocation(''); setSort('recommended') }} className="mt-6">
                Reset filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </section>
  )
}

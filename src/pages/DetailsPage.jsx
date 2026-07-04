import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FiArrowLeft, FiCheckCircle, FiHeart, FiShare2, FiTool, FiCalendar, FiDollarSign, FiMapPin, FiUser } from 'react-icons/fi'
import equipment from '../data/equipment'
import owners from '../data/owners'
import Rating from '../components/Rating'
import Button from '../components/Button'
import Badge from '../components/Badge'
import { formatCurrency } from '../utils/format'

export default function DetailsPage() {
  const { slug } = useParams()
  const item = equipment.find((entry) => entry.slug === slug) || equipment[0]
  const [selectedImage, setSelectedImage] = useState(item.images[0])
  const related = equipment.filter((entry) => entry.categorySlug === item.categorySlug && entry.id !== item.id).slice(0, 3)
  const owner = owners.find((entry) => entry.id === item.ownerId)

  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="flex items-center justify-between gap-4">
        <Link to="/listings" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700">
          <FiArrowLeft /> Back to listings
        </Link>
        <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
          <Button variant="secondary" className="inline-flex items-center gap-2 px-4 py-3">
            <FiHeart /> Add to wishlist
          </Button>
          <Button variant="secondary" className="inline-flex items-center gap-2 px-4 py-3">
            <FiShare2 /> Share
          </Button>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
            <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
              <div>
                <div className="rounded-[28px] overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img src={selectedImage} alt={item.name} className="h-[420px] w-full object-cover" />
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-4">
                  {item.images.map((image) => (
                    <button key={image} type="button" onClick={() => setSelectedImage(image)} className={`overflow-hidden rounded-3xl border ${selectedImage === image ? 'border-brand-500' : 'border-slate-200'} bg-white transition dark:border-slate-800 dark:bg-slate-900`}>
                      <img src={image} alt={item.name} className="h-20 w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
              <aside className="rounded-[28px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Pricing</p>
                    <p className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">{formatCurrency(item.pricePerDay)} / day</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-950">
                    <div className="text-sm text-slate-500 dark:text-slate-400">Deposit</div>
                    <div className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{formatCurrency(item.deposit)}</div>
                  </div>
                  <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                    <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                      <span>Availability</span>
                      <Badge variant={item.isAvailable ? 'success' : 'danger'}>{item.isAvailable ? 'Available' : 'Booked'}</Badge>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <FiCalendar /> Available for instant booking
                    </div>
                  </div>
                  <Button variant="primary" className="w-full py-4">Book now</Button>
                </div>
              </aside>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[32px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
              <div className="flex flex-wrap items-center gap-3 text-slate-600 dark:text-slate-400">
                <Rating value={item.rating} count={item.reviewCount} />
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span>{item.location}</span>
              </div>
              <h2 className="mt-6 text-3xl font-semibold text-slate-950 dark:text-white">{item.name}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
              <div className="mt-8 space-y-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Specifications</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {Object.entries(item.specifications).map(([key, value]) => (
                      <div key={key} className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{key}</p>
                        <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Features</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {item.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3 rounded-3xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                        <FiCheckCircle className="text-brand-600" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800">
                    <img src={owner.avatar} alt={owner.name} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-slate-950 dark:text-white">{owner.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{owner.location}</p>
                  </div>
                </div>
                <div className="mt-5 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <div className="flex items-center justify-between">
                    <span>Rating</span>
                    <span>{owner.rating} ★</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Response time</span>
                    <span>{owner.responseTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Verified</span>
                    <span>{owner.verified ? 'Yes' : 'No'}</span>
                  </div>
                </div>
                <Button variant="secondary" className="mt-6 w-full">View owner</Button>
              </div>

              <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Related equipment</p>
                <div className="mt-5 space-y-4">
                  {related.map((item) => (
                    <Link key={item.id} to={`/details/${item.slug}`} className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-900">
                      <img src={item.images[0]} alt={item.name} className="h-16 w-16 rounded-3xl object-cover" />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{item.location}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

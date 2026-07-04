import { FiStar } from 'react-icons/fi'

const reviews = [
  { id: 1, author: 'Nisha K.', rating: 5, comment: 'Excellent experience and the equipment arrived on time.' },
  { id: 2, author: 'Rohan P.', rating: 4, comment: 'Great service, the camera was in perfect condition.' },
  { id: 3, author: 'Priya S.', rating: 5, comment: 'Smooth checkout and support responded quickly.' },
]

export default function ReviewsPage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Reviews</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">What customers are saying.</h1>
          </div>
          <span className="rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">4.8 overall rating</span>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.id} className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-slate-900 dark:text-white">{review.author}</p>
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <FiStar key={idx} />
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

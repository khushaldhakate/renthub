import { useState } from 'react'
import { FiStar } from 'react-icons/fi'
import Button from '../components/Button'

const stars = [1, 2, 3, 4, 5]

export default function WriteReviewPage() {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')

  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Write a review</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Share your experience with the community.</h1>
          </div>
          <span className="rounded-full bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">Rating: {rating}</span>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6 rounded-[32px] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-100">Rate your booking</p>
              <div className="mt-4 flex items-center gap-3">
                {stars.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    className={`rounded-full p-3 transition ${value <= rating ? 'bg-amber-100 text-amber-500 dark:bg-amber-500/20 dark:text-amber-300' : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}
                  >
                    <FiStar size={18} />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-100">Review</label>
              <textarea
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                rows={8}
                placeholder="Write your review here..."
                className="w-full rounded-[28px] border border-slate-200 bg-white px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>
          <aside className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Review details</p>
            <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <p>Share your rating and feedback to help other renters.</p>
              <p>Reviews are shown on equipment detail pages after approval.</p>
              <p>Keep comments constructive and focused on rental quality.</p>
            </div>
            <Button variant="primary" className="mt-6 w-full py-4">Submit review</Button>
          </aside>
        </div>
      </div>
    </section>
  )
}

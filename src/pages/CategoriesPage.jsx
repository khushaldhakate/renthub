import categories from '../data/categories'
import CategoryCard from '../components/CategoryCard'

export default function CategoriesPage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Browse categories</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">Find equipment by category.</h1>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">Explore curated collections for photography, drones, bikes, and audio gear. Pick the category that fits your next project.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}

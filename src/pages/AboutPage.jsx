import Button from '../components/Button'

export default function AboutPage() {
  return (
    <section className="space-y-10 pb-24 pt-6">
      <div className="rounded-[36px] border border-slate-200/80 bg-white p-8 shadow-soft dark:border-slate-800/80 dark:bg-slate-950">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">About RentHub</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-white">A smarter way to rent and share equipment across India.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              RentHub connects renters with trusted owners, bringing professional gear and trusted support together in one seamless experience. From cameras to camping gear, we help you book what you need with confidence.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Transparent pricing',
                'Fast local delivery',
                'Verified owners',
                'Flexible pickup options',
              ].map((item) => (
                <div key={item} className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
                  <p className="font-semibold text-slate-900 dark:text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900">
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Platform values</p>
            <div className="mt-6 space-y-4">
              {[
                { title: 'Trust-first', desc: 'Verified owner profiles and quality checks for every listing.' },
                { title: 'Flexible rentals', desc: 'Book daily or weekly with simple cancellation and support.' },
                { title: 'Community powered', desc: 'Local owners and renters build a reliable marketplace.' },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-950">
                  <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
            <Button variant="primary" className="mt-6">Learn more</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

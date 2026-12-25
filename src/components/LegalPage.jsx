export default function LegalPage({ title, updated, children }) {
  return (
    <section className="pt-32 sm:pt-36 pb-20 px-5">
      <article className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 text-slate-700 leading-relaxed space-y-4 [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-xl [&_h2]:text-slate-900 [&_h2]:pt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_a]:text-teal-700 [&_a]:underline">
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">{title}</h1>
        <p className="text-sm text-slate-500">Last updated: {updated}</p>
        {children}
      </article>
    </section>
  )
}

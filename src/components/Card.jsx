export default function Card({ children, className = '' }) {
  return (
    <article className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 ${className}`}>
      {children}
    </article>
  )
}
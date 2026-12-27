export default function ProductsLoading() {
  return (
    <div
      className="mx-auto max-w-7xl animate-pulse px-4 py-10 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="Loading products"
    >
      <div className="mb-2 h-4 w-32 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="space-y-2">
          <div className="h-8 w-36 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-72 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
        <div className="h-10 w-32 rounded-md bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="mb-5 h-16 rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]" />
      <div className="h-96 rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]" />
    </div>
  );
}

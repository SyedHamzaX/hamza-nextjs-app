export default function CategoriesLoading() {
  return (
    <div
      className="mx-auto max-w-7xl animate-pulse px-4 py-10 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="Loading categories"
    >
      <div className="mb-2 h-4 w-36 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mb-8 space-y-2 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="h-8 w-40 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-72 rounded bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="h-60 rounded-lg border border-slate-200 bg-white lg:col-span-4 dark:border-slate-800 dark:bg-[#111827]" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-36 rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

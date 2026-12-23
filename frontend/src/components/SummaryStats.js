function SummaryStats({ counts }) {
  const items = [
    { label: 'Total', value: counts.all, style: 'border-slate-200 bg-white text-slate-900', labelStyle: 'text-slate-600' },
    { label: 'Active', value: counts.active, style: 'border-indigo-200 bg-indigo-50 text-indigo-900', labelStyle: 'text-indigo-800' },
    { label: 'Done', value: counts.completed, style: 'border-emerald-200 bg-emerald-50 text-emerald-900', labelStyle: 'text-emerald-800' },
  ];

  return (
    <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:min-w-[320px]" aria-label="Task summary">
      {items.map((item) => (
        <div key={item.label} className={`rounded-xl border px-3 py-2.5 text-center shadow-sm sm:px-4 sm:py-3 ${item.style}`}>
          <p className={`text-xs font-semibold uppercase tracking-wide ${item.labelStyle}`}>{item.label}</p>
          <p className="mt-0.5 text-lg font-bold sm:text-xl">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

export default SummaryStats;

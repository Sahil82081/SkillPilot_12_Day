const NAV_ITEMS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
];

function NavButtons({ activeFilter, counts, onSelect, mobile = false }) {
  return NAV_ITEMS.map((item) => {
    const isActive = activeFilter === item.id;
    const layout = mobile
      ? 'flex min-h-[44px] w-full items-center justify-between px-4 py-2.5'
      : 'inline-flex min-h-[40px] items-center gap-2 px-3.5 py-2';
    const colors = isActive
      ? 'bg-indigo-700 text-white shadow-sm'
      : 'text-slate-800 hover:bg-slate-100';
    const badge = isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-800';

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onSelect(item.id)}
        aria-current={isActive ? 'page' : undefined}
        className={`${layout} rounded-xl text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2 ${colors}`}
      >
        <span>{item.label}</span>
        <span className={`inline-flex min-w-[22px] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold ${badge}`}>
          {counts[item.id]}
        </span>
      </button>
    );
  });
}

export default NavButtons;

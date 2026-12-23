function AppFooter({ apiUrl }) {
  return (
    <footer className="border-t border-slate-200 bg-white/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-medium text-slate-700">API:</span>
          <code className="break-all rounded-md bg-slate-100 px-2 py-0.5 text-slate-800">{apiUrl}</code>
        </div>
        <p>Built with React &amp; Tailwind CSS &middot; Accessible contrast</p>
      </div>
    </footer>
  );
}

export default AppFooter;

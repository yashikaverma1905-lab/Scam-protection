function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6">
        <header className="flex items-center justify-between py-7">
          <a className="text-lg font-semibold tracking-tight" href="/">
            ScamShield <span className="text-emerald-400">AI</span>
          </a>
          <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
            Early preview
          </span>
        </header>

        <section className="grid flex-1 items-center gap-12 py-16 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-emerald-400">
              Think twice. Stay safer.
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              A clearer moment before you click.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              ScamShield AI is being built to help people recognize suspicious
              digital messages and make more informed decisions.
            </p>
            <a
              className="mt-9 inline-flex rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
              href="#how-it-starts"
            >
              Explore the project
            </a>
          </div>

          <aside
            aria-label="Safety reminder"
            className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-emerald-950/20"
          >
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-2xl text-emerald-300">
              !
            </div>
            <p className="text-sm font-medium text-emerald-300">
              A useful pause
            </p>
            <h2 className="mt-3 text-2xl font-semibold">
              Urgent message? Verify it another way.
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              Avoid opening unexpected links or sharing sensitive information.
              Contact the organization through a trusted channel instead.
            </p>
          </aside>
        </section>

        <footer
          className="border-t border-slate-800 py-6 text-sm text-slate-500"
          id="how-it-starts"
        >
          ScamShield AI is an early project scaffold. Automated scam analysis
          is not available yet.
        </footer>
      </div>
    </main>
  );
}

export default App;

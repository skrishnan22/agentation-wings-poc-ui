export default function Home() {
  return (
    <div className="min-h-screen px-5 py-8 sm:px-8 lg:px-12">
      <main className="mx-auto max-w-6xl rounded-3xl border border-[var(--line)] bg-[var(--surface)]/95 p-6 shadow-[0_16px_60px_rgba(44,32,20,0.08)] sm:p-10">
        <nav className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
          <p className="font-serif text-2xl tracking-tight">Northstar Studio</p>
          <div className="flex items-center gap-2 text-sm text-[var(--muted)] sm:gap-6">
            <a className="hover:text-[var(--foreground)]" href="#work">Work</a>
            <a className="hover:text-[var(--foreground)]" href="#method">Method</a>
            <a className="hover:text-[var(--foreground)]" href="#contact">Contact</a>
            <a
              className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              href="#contact"
            >
              Book intro call
            </a>
          </div>
        </nav>

        <section className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div>
            <p className="mb-4 inline-block rounded-full border border-[var(--line)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Product launch partner
            </p>
            <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Landing pages that feel handcrafted, not assembled.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              We design and ship high-conversion pages for teams that need a sharp story,
              standout visuals, and confident technical delivery in weeks, not quarters.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--accent-strong)]"
                href="#contact"
              >
                Start a project
              </a>
              <a
                className="rounded-full border border-[var(--line)] bg-white px-6 py-3 text-sm font-medium hover:border-[var(--accent)] hover:text-[var(--accent)]"
                href="#work"
              >
                See examples
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--line)] bg-[#fdfaf5] p-6 shadow-[0_10px_35px_rgba(44,32,20,0.07)]">
            <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Recent outcomes</p>
            <ul className="space-y-5">
              <li className="border-l-2 border-[var(--accent)] pl-4">
                <p className="text-2xl font-semibold">+41%</p>
                <p className="text-sm text-[var(--muted)]">Demo bookings in first 21 days</p>
              </li>
              <li className="border-l-2 border-[var(--accent)] pl-4">
                <p className="text-2xl font-semibold">3.2x</p>
                <p className="text-sm text-[var(--muted)]">Higher scroll depth on long-form pages</p>
              </li>
              <li className="border-l-2 border-[var(--accent)] pl-4">
                <p className="text-2xl font-semibold">14 days</p>
                <p className="text-sm text-[var(--muted)]">Typical timeline from kickoff to launch</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="work" className="mt-16 grid gap-4 sm:grid-cols-3">
          {[
            ["Narrative strategy", "Messaging architecture and conversion-first page flow."],
            ["Visual direction", "Brand-aligned typography, layout systems, and UI polish."],
            ["Build + launch", "Production Next.js implementation with analytics hooks."]
          ].map(([title, copy]) => (
            <article key={title} className="rounded-2xl border border-[var(--line)] bg-white p-5">
              <h2 className="font-serif text-2xl">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{copy}</p>
            </article>
          ))}
        </section>

        <section id="method" className="mt-16 rounded-2xl border border-[var(--line)] bg-[#f7f3ea] p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Our process</p>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            {["Discover", "Design", "Deploy"].map((step, index) => (
              <div key={step}>
                <p className="text-xs text-[var(--muted)]">0{index + 1}</p>
                <h3 className="font-serif text-3xl">{step}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {step === "Discover" && "Audience interviews, positioning audit, and offer shaping."}
                  {step === "Design" && "High-fidelity direction with motion, hierarchy, and content systems."}
                  {step === "Deploy" && "Clean implementation with QA, analytics, and launch support."}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[var(--line)] pt-8 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-3xl leading-tight sm:text-4xl">Let us design your next launch page.</p>
            <p className="mt-2 text-[var(--muted)]">Share your product and timeline. We reply within one business day.</p>
          </div>
          <a
            className="rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-medium text-[var(--surface)] hover:opacity-90"
            href="mailto:hello@northstarstudio.example"
          >
            hello@northstarstudio.example
          </a>
        </section>
      </main>
    </div>
  );
}

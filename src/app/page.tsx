const nav = ["About", "Programs", "Events", "Builders", "Partners"];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B1020] text-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="text-lg font-semibold tracking-wide">Superteam Malaysia</div>
        <nav className="hidden gap-6 text-sm text-white/80 md:flex">
          {nav.map((item) => (
            <a key={item} href="#" className="transition hover:text-white">
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-20 pt-8 md:grid-cols-2 md:pt-16">
        <section className="space-y-6">
          <p className="inline-block rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-medium text-cyan-200">
            Malaysia Builders Hub
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Build with Solana.
            <br />
            Win globally from Malaysia.
          </h1>
          <p className="max-w-xl text-base text-white/75 md:text-lg">
            Superteam Malaysia helps founders, devs, and creators find grants,
            join bounties, and ship products for the Solana ecosystem.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#071225] transition hover:bg-cyan-300">
              Join the Community
            </button>
            <button className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold transition hover:border-white/60">
              Explore Opportunities
            </button>
          </div>
        </section>

        <section className="grid gap-4 md:pt-10">
          {[
            ["$120k+", "Community earnings from grants and bounties"],
            ["35+", "Active local builders and contributors"],
            ["12", "Workshops, bootcamps, and hack meetups this year"],
          ].map(([value, label]) => (
            <article
              key={value}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
            >
              <p className="text-3xl font-bold text-cyan-300">{value}</p>
              <p className="mt-2 text-sm text-white/70">{label}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

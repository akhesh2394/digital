import Link from "next/link";

const canticas = [
  { slug: "inferno", label: "Inferno" },
  { slug: "purgatorio", label: "Purgatorio" },
  { slug: "paradiso", label: "Paradiso" },
];

export default function DivineComedyLanding() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">The Divine Comedy</h1>
      <p className="mt-2 text-slate-700">
        Choose a cantica to browse cantos. Each canto has tabs for the main text, translations, commentary, and images.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {canticas.map((c) => (
          <Link
            key={c.slug}
            href={`/dante/divine-comedy/${c.slug}`}
            className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow"
          >
            <div className="text-lg font-semibold">{c.label}</div>
            <div className="mt-1 text-sm text-slate-600">Browse cantos →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

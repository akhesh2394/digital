import Link from "next/link";
import { listCantos, type Cantica, formatCantoLabel } from "@/lib/content";
import { notFound } from "next/navigation";

export default function CanticaPage({ params }: { params: { cantica: Cantica } }) {
  const cantica = params.cantica;
  if (!["inferno", "purgatorio", "paradiso"].includes(cantica)) return notFound();

  const cantos = listCantos(cantica);
  return (
    <div>
      <h1 className="text-2xl font-semibold capitalize">{cantica}</h1>
      <p className="mt-2 text-slate-700">
        Add more cantos by creating JSON files in <code className="rounded bg-slate-100 px-1">content/divine-comedy/{cantica}</code>.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cantos.map((c) => (
          <Link
            key={c.canto}
            href={`/dante/divine-comedy/${cantica}/${c.canto}`}
            className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow"
          >
            <div className="font-semibold">{formatCantoLabel(cantica, c.canto)}</div>
            <div className="mt-1 text-sm text-slate-600">{c.title}</div>
          </Link>
        ))}
        {cantos.length === 0 && (
          <div className="rounded-2xl border bg-white p-4 text-sm text-slate-700">
            No cantos yet. Start with <code>01.json</code>.
          </div>
        )}
      </div>
    </div>
  );
}

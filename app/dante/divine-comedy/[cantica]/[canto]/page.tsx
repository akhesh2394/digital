import Link from "next/link";
import Tabs from "@/components/Tabs";
import { getCanto, listCantos, recommendedCitation, type Cantica, formatCantoLabel } from "@/lib/content";
import { notFound } from "next/navigation";

export default function ReaderPage({ params }: { params: { cantica: Cantica; canto: string } }) {
  const cantica = params.cantica;
  if (!["inferno", "purgatorio", "paradiso"].includes(cantica)) return notFound();

  const cantoNum = Number(params.canto);
  if (!Number.isFinite(cantoNum)) return notFound();

  const doc = getCanto(cantica, cantoNum);
  if (!doc) return notFound();

  const all = listCantos(cantica);
  const idx = all.findIndex((x) => x.canto === cantoNum);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;

  const title = `${formatCantoLabel(cantica, cantoNum)} — ${doc.title}`;

  const cite = recommendedCitation({
    author: "Your Editor Name",
    title,
    url: `https://your-domain.example/dante/divine-comedy/${cantica}/${cantoNum}`,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <article className="rounded-2xl border bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm text-slate-600">{formatCantoLabel(cantica, cantoNum)}</div>
            <h1 className="text-2xl font-semibold">{doc.title}</h1>
          </div>

          <div className="flex gap-2">
            {prev && (
              <Link
                href={`/dante/divine-comedy/${cantica}/${prev.canto}`}
                className="rounded-full border bg-white px-3 py-1 text-sm hover:bg-slate-50"
              >
                ← Prev
              </Link>
            )}
            {next && (
              <Link
                href={`/dante/divine-comedy/${cantica}/${next.canto}`}
                className="rounded-full border bg-white px-3 py-1 text-sm hover:bg-slate-50"
              >
                Next →
              </Link>
            )}
          </div>
        </div>

        <div className="mt-5">
          <Tabs
            tabs={[
              { id: "italian", label: "Poem", content: <pre className="whitespace-pre-wrap text-sm leading-6">{doc.italian}</pre> },
              { id: "mandelbaum", label: "Mandelbaum", content: <pre className="whitespace-pre-wrap text-sm leading-6">{doc.mandelbaum}</pre> },
              { id: "longfellow", label: "Longfellow", content: <pre className="whitespace-pre-wrap text-sm leading-6">{doc.longfellow}</pre> },
              { id: "commentary", label: "Commentary", content: <div className="prose max-w-none"><p className="text-slate-700 whitespace-pre-wrap">{doc.commentary}</p></div> },
              {
                id: "images",
                label: "Images",
                content: (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {doc.images.length === 0 ? (
                      <div className="text-sm text-slate-700">No images yet.</div>
                    ) : (
                      doc.images.map((img) => (
                        <figure key={img.src} className="rounded-2xl border p-3">
                          <img src={img.src} alt={img.caption ?? ""} className="w-full rounded-xl" />
                          {img.caption ? <figcaption className="mt-2 text-sm text-slate-600">{img.caption}</figcaption> : null}
                        </figure>
                      ))
                    )}
                  </div>
                ),
              },
            ]}
            initialId="italian"
          />
        </div>
      </article>

      <aside className="rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="font-semibold">Tools</h2>

        <div className="mt-3 space-y-3 text-sm">
          <div>
            <div className="font-medium">Recommended citation</div>
            <div className="mt-1 rounded-xl bg-slate-50 p-3 text-slate-700">{cite}</div>
          </div>

          <div>
            <div className="font-medium">Cantos</div>
            <ul className="mt-1 max-h-[45vh] overflow-auto rounded-xl border bg-white p-2">
              {all.map((c) => (
                <li key={c.canto}>
                  <Link
                    href={`/dante/divine-comedy/${cantica}/${c.canto}`}
                    className={[
                      "block rounded-lg px-2 py-1 hover:bg-slate-50",
                      c.canto === cantoNum ? "bg-slate-100 font-medium" : "",
                    ].join(" ")}
                  >
                    {c.canto}. {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}

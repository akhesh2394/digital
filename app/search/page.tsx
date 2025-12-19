"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import FlexSearch from "flexsearch";

type IndexDoc = {
  id: string;
  title: string;
  href: string;
  body: string;
};

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [docs, setDocs] = useState<IndexDoc[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/search-index.json")
      .then((r) => r.json())
      .then((data) => setDocs(data.docs))
      .finally(() => setLoaded(true));
  }, []);

  const index = useMemo(() => {
    const idx = new (FlexSearch as any).Index({ tokenize: "forward", cache: true });
    docs.forEach((d, i) => idx.add(i, `${d.title}\n${d.body}`));
    return idx;
  }, [docs]);

  const results: IndexDoc[] = useMemo(() => {
    if (!q.trim() || docs.length === 0) return [];
    const hits: number[] = index.search(q, 20);
    return hits.map((i) => docs[i]).filter(Boolean);
  }, [q, index, docs]);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Search</h1>
      <p className="mt-2 text-slate-700">
        This search indexes your local content at build time. Run <code className="rounded bg-slate-100 px-1">npm run build</code> after adding content.
      </p>

      <div className="mt-5">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search cantos and pages…"
          className="w-full rounded-2xl border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-slate-300"
        />
      </div>

      {!loaded ? (
        <div className="mt-6 text-sm text-slate-700">Loading index…</div>
      ) : (
        <div className="mt-6 space-y-3">
          {q.trim() && results.length === 0 ? (
            <div className="text-sm text-slate-700">No results.</div>
          ) : null}
          {results.map((r) => (
            <Link key={r.id} href={r.href} className="block rounded-2xl border bg-white p-4 shadow-sm hover:shadow">
              <div className="font-semibold">{r.title}</div>
              <div className="mt-1 line-clamp-2 text-sm text-slate-600">{r.body}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

import { getPage } from "@/lib/content";

export default function Page() {
  const doc = getPage("history");
  return (
    <div className="prose max-w-none">
      <h1>History</h1>
      <p className="text-slate-600">Edit this content in <code>content/pages/history.json</code>.</p>
      <div className="rounded-2xl border bg-white p-5">
        <pre className="whitespace-pre-wrap">{doc?.body ?? "Missing content/pages/history.json"}</pre>
      </div>
    </div>
  );
}

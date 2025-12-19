import { getPage } from "@/lib/content";

export default function Page() {
  const doc = getPage("about");
  return (
    <div className="prose max-w-none">
      <h1>About</h1>
      <p className="text-slate-600">Edit this content in <code>content/pages/about.json</code>.</p>
      <div className="rounded-2xl border bg-white p-5">
        <pre className="whitespace-pre-wrap">{doc?.body ?? "Missing content/pages/about.json"}</pre>
      </div>
    </div>
  );
}

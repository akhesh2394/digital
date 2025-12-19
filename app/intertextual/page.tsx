import { getPage } from "@/lib/content";

export default function Page() {
  const doc = getPage("intertextual");
  return (
    <div className="prose max-w-none">
      <h1>Intertextual Dante</h1>
      <p className="text-slate-600">Edit this content in <code>content/pages/intertextual.json</code>.</p>
      <div className="rounded-2xl border bg-white p-5">
        <pre className="whitespace-pre-wrap">{doc?.body ?? "Missing content/pages/intertextual.json"}</pre>
      </div>
    </div>
  );
}

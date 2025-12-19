import Link from "next/link";

export default function HomePage() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      <section className="md:col-span-2">
        <h1 className="text-3xl font-semibold tracking-tight">A Digital Dante–style site</h1>
        <p className="mt-3 text-slate-700">
          This template is designed for a scholarly “reading + commentary + media” experience: a digital edition
          of a text with translations, commentary, images, and supporting research sections.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link href="/dante/divine-comedy" className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow">
            <h2 className="font-semibold">Read</h2>
            <p className="mt-1 text-sm text-slate-600">Cantos, translations, commentary, images.</p>
          </Link>

          <Link href="/intertextual" className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow">
            <h2 className="font-semibold">Intertextuality</h2>
            <p className="mt-1 text-sm text-slate-600">Cross-references, bibliography, related texts.</p>
          </Link>

          <Link href="/dante-course" className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow">
            <h2 className="font-semibold">Course</h2>
            <p className="mt-1 text-sm text-slate-600">Lecture list, syllabus, media links.</p>
          </Link>

          <Link href="/site-index" className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow">
            <h2 className="font-semibold">Site Index</h2>
            <p className="mt-1 text-sm text-slate-600">Everything, in one list.</p>
          </Link>
        </div>
      </section>

      <aside className="rounded-2xl border bg-white p-5 shadow-sm">
        <h3 className="font-semibold">Next steps</h3>
        <ul className="mt-3 list-disc pl-5 text-sm text-slate-700 space-y-2">
          <li>Add canto content in <code className="rounded bg-slate-100 px-1">content/divine-comedy/*</code></li>
          <li>Edit section pages in <code className="rounded bg-slate-100 px-1">content/pages/*</code></li>
          <li>Run <code className="rounded bg-slate-100 px-1">npm run build</code> to generate the search index</li>
        </ul>
      </aside>
    </div>
  );
}

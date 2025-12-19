import Link from "next/link";

const nav = [
  { href: "/dante/divine-comedy", label: "Divine Comedy" },
  { href: "/dante-course", label: "Dante Course" },
  { href: "/intertextual", label: "Intertextual Dante" },
  { href: "/images", label: "Image" },
  { href: "/sound", label: "Sound" },
  { href: "/history", label: "History" },
  { href: "/texts", label: "Text" },
  { href: "/about", label: "About" },
  { href: "/submit", label: "Submit" },
  { href: "/search", label: "Search" },
];

export default function TopNav() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3">
        <Link href="/" className="font-semibold tracking-tight">
          Digital Dante (Clone)
        </Link>
        <nav className="hidden flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm md:flex">
          {nav.map((i) => (
            <Link key={i.href} href={i.href} className="text-slate-700 hover:text-slate-900">
              {i.label}
            </Link>
          ))}
        </nav>
        <Link href="/search" className="md:hidden text-sm text-slate-700 hover:text-slate-900">
          Search
        </Link>
      </div>
    </header>
  );
}

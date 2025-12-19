import Link from "next/link";

const links = [
  { href: "/dante/divine-comedy", label: "Divine Comedy (reader)" },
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

export default function SiteIndexPage() {
  return (
    <div className="prose max-w-none">
      <h1>Site Index</h1>
      <p>A quick jump list of the main sections.</p>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

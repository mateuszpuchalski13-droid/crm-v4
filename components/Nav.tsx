import Link from 'next/link';

const items: Array<[string, string]> = [
  ['Dashboard', '/dashboard'],
  ['Leady', '/leads'],
  ['Inwestycje', '/projects'],
  ['Montaże', '/installations'],
];

export function Nav() {
  return (
    <aside className="min-h-screen w-64 bg-slate-950 p-6 text-white">
      <div className="mb-10 text-2xl font-bold">CRM OZE</div>
      <nav className="space-y-2">
        {items.map(([label, href]) => (
          <Link key={href} href={href} className="block rounded-lg px-4 py-3 text-slate-200 hover:bg-slate-800">
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

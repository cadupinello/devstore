import Link from "next/link";

export function Header() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-5">
        <Link href="/" className="text-2xl font-extrabold text-white">
          Devstore
        </Link>
      </div>

      <div className="flex items-center gap-4"></div>
    </header>
  );
}

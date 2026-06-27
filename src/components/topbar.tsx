"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export interface NavItem {
  href: string;
  label: string;
}

export default function Topbar({
  nav,
  nome,
  papelLabel,
}: {
  nav: NavItem[];
  nome: string;
  papelLabel: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function sair() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <Link href="/" className="brand" style={{ textDecoration: "none" }}>
          Legis<b>Conform</b>
        </Link>
        <nav className="nav">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "active" : ""}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="topbar-right">
          <div style={{ textAlign: "right", lineHeight: 1.2 }}>
            <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{nome}</div>
            <div className="eyebrow">{papelLabel}</div>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={sair}>
            Sair
          </button>
        </div>
      </div>
    </header>
  );
}

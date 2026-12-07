"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const navItems = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
    { name: "Agenda", url: "/agenda" },
    { name: "Gallery", url: "/gallery" },
    { name: "Speakers", url: "/speakers" },
    { name: "Past Speakers", url: "/pspeakers" }
  ];

  return (
    <header className="cs-header">
      <nav className="cs-nav">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.url}
            className={
              pathname === item.url ? "is-active" : ""
            }
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}
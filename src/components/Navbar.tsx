"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dancing_Script } from "next/font/google";

const dancingScript = Dancing_Script({
    subsets: ["latin"],
    weight: ["400", "700"],
});

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/gallery" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <header style={{ height: "var(--header-height)" }} className="flex-center w-full sticky top-0 z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)]">
            <nav className="container flex items-center justify-between h-full">
                <Link href="/" className={`${dancingScript.className} text-3xl font-bold text-[var(--foreground)]`}>
                    Jack Rainfield
                </Link>

                <ul className="flex gap-8">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={`text-sm tracking-wide uppercase transition-colors hover:text-[var(--foreground)] ${pathname === link.href ? "text-[var(--foreground)] font-medium" : "text-[var(--muted-foreground)]"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

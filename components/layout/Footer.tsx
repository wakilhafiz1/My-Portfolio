"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { person } from "@/lib/data";

export function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <b className="text-lg font-bold tracking-tight text-slate-900 block">{person.name}</b>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              {person.title}<br />
              {person.location}
            </p>
          </div>
          <div>
            <b className="text-sm font-semibold text-slate-900 block mb-3">Pages</b>
            <nav className="flex flex-col gap-2" aria-label="Footer Pages">
              <Link href="/" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Home</Link>
              <Link href="/services" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Services</Link>
              <Link href="/blog" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Blog</Link>
              <Link href="/tools" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Free tools</Link>
              <Link href="/experience" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Experience</Link>
              <Link href="/about" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">About</Link>
              <Link href="/case-studies" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Case Studies</Link>
            </nav>
          </div>
          <div>
            <b className="text-sm font-semibold text-slate-900 block mb-3">Contact</b>
            <div className="flex flex-col gap-2 text-sm text-slate-500">
              <a href={`mailto:${person.email}`} className="hover:text-indigo-600 transition-colors">{person.email}</a>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">LinkedIn</a>
              <a href={person.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">Facebook</a>
              <Link href="/contact" className="hover:text-indigo-600 transition-colors">Send a message</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-100 text-xs text-slate-500">
          © {year} {person.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

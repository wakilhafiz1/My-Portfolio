"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { person, serviceDropdownItems } from "@/lib/data";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/tools", label: "Free tools" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
    setServicesDropdownOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100/80 transition-shadow duration-200 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-2.5 font-bold text-slate-900 min-w-0 transition-all duration-200 hover:opacity-85 hover:-translate-y-0.5"
          >
            <span className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white text-[13px] font-extrabold tracking-normal">
              SW
            </span>
            <span className="text-[15px] sm:text-[17px] font-bold text-slate-950 truncate">{person.name}</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isServices = link.href === "/services";
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (isServices) {
                return (
                  <div
                    key={link.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <Link
                      href="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition-all duration-200 ${
                        active
                          ? "text-slate-950 font-semibold bg-slate-100/90 shadow-2xs"
                          : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/80 hover:-translate-y-0.5"
                      }`}
                      aria-current={active ? "page" : undefined}
                      aria-expanded={servicesDropdownOpen}
                      aria-haspopup="true"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          servicesDropdownOpen ? "rotate-180 text-indigo-600" : "text-slate-400"
                        }`}
                      />
                      {active && (
                        <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-indigo-600 rounded-full" />
                      )}
                    </Link>

                    {/* Desktop Dropdown Card */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 pt-2 w-76 sm:w-80 z-50">
                        <div className="rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-md p-2 shadow-xl ring-1 ring-slate-900/5">
                          {/* All Services Featured Item */}
                          <Link
                            href="/services"
                            onClick={() => setServicesDropdownOpen(false)}
                            className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-[13.5px] font-semibold text-slate-900 border border-slate-200/60 hover:bg-indigo-50/80 hover:border-indigo-200 hover:text-indigo-600 transition-all group"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-600 text-white text-[11px] font-bold shadow-xs">
                                ✦
                              </span>
                              <span>All Services</span>
                            </div>
                            <ArrowRight
                              size={14}
                              className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all"
                            />
                          </Link>

                          <div className="my-1.5 border-t border-slate-100" />

                          {/* Individual Services */}
                          <div className="space-y-0.5">
                            {serviceDropdownItems
                              .filter((item) => !item.isMain)
                              .map((item) => (
                                <Link
                                  key={item.title}
                                  href={item.href}
                                  onClick={() => setServicesDropdownOpen(false)}
                                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-[13px] font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50 transition-all group"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300 group-hover:bg-indigo-600 group-hover:scale-125 transition-all shrink-0" />
                                  <span className="truncate">{item.title}</span>
                                </Link>
                              ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-all duration-200 ${
                    active
                      ? "text-slate-950 font-semibold bg-slate-100/90 shadow-2xs"
                      : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/80 hover:-translate-y-0.5"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-indigo-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Hire me CTA */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-slate-800 hover:shadow-md hover:-translate-y-0.5 active:scale-95"
            >
              Hire me
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden rounded-md p-2 text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav
            id="mobile-menu"
            className="md:hidden border-t border-slate-100 py-3"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => {
              const isServices = link.href === "/services";
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (isServices) {
                return (
                  <div key={link.href} className="space-y-1">
                    <div
                      className={`flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                        active
                          ? "text-indigo-600 bg-indigo-50 font-semibold"
                          : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                      }`}
                    >
                      <Link
                        href="/services"
                        onClick={() => setOpen(false)}
                        className="flex-1"
                        aria-current={active ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMobileServicesOpen(!mobileServicesOpen);
                        }}
                        className="p-1 text-slate-500 hover:text-slate-900 transition-colors"
                        aria-label={mobileServicesOpen ? "Collapse services" : "Expand services"}
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${
                            mobileServicesOpen ? "rotate-180 text-indigo-600" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="ml-4 pl-3 border-l-2 border-indigo-100 space-y-1 py-1">
                        <Link
                          href="/services"
                          onClick={() => {
                            setOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          className="flex items-center justify-between px-3 py-2 text-xs font-bold text-indigo-600 bg-indigo-50/70 rounded-lg hover:bg-indigo-100 transition-colors"
                        >
                          <span>All Services</span>
                          <ArrowRight size={12} />
                        </Link>
                        {serviceDropdownItems
                          .filter((item) => !item.isMain)
                          .map((item) => (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={() => {
                                setOpen(false);
                                setMobileServicesOpen(false);
                              }}
                              className="block px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-colors truncate"
                            >
                              {item.title}
                            </Link>
                          ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                    active
                      ? "text-indigo-600 bg-indigo-50 font-semibold"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950 hover:translate-x-1"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 px-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="block text-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 transition-colors"
              >
                Hire me
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

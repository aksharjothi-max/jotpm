"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { primaryCta, primaryNavigation } from "@/config/navigation";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuId = useId();
  const servicesId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function closeMenus() {
    setOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (servicesOpen) {
          setServicesOpen(false);
          servicesButtonRef.current?.focus();
          return;
        }
        if (open) {
          setOpen(false);
          openButtonRef.current?.focus();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, servicesOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-navy/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Logo variant="light" />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {primaryNavigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              if (item.children) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setServicesOpen(false);
                      }
                    }}
                  >
                    <button
                      ref={servicesButtonRef}
                      type="button"
                      className={cn(
                        "inline-flex min-h-11 items-center gap-1 px-3 text-sm tracking-wide",
                        active ? "text-gold" : "text-mist hover:text-paper",
                      )}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      aria-controls={servicesId}
                      onClick={() => setServicesOpen((value) => !value)}
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <div
                      id={servicesId}
                      hidden={!servicesOpen}
                      className="absolute left-0 top-full w-[22rem] border border-line bg-slate p-3 shadow-xl"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3 py-2.5 hover:bg-navy-2"
                          onClick={closeMenus}
                        >
                          <span className="block text-sm text-paper">{child.label}</span>
                          <span className="mt-1 block text-xs leading-5 text-mist">
                            {child.description}
                          </span>
                        </Link>
                      ))}
                      <Link
                        href={item.href}
                        className="mt-1 block border-t border-line px-3 py-2 text-xs uppercase tracking-[0.16em] text-gold"
                        onClick={closeMenus}
                      >
                        All services
                      </Link>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex min-h-11 items-center px-3 text-sm tracking-wide",
                    active ? "text-gold" : "text-mist hover:text-paper",
                  )}
                  onClick={closeMenus}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="hidden lg:block">
            <Link
              href={primaryCta.href}
              className="inline-flex min-h-11 items-center bg-gold px-4 text-sm text-navy hover:bg-[#c9b48d]"
            >
              {primaryCta.label}
            </Link>
          </div>
          <button
            ref={openButtonRef}
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-paper lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </header>

      {open ? (
        <div id={menuId} className="fixed inset-0 z-[80] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-navy/70"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-dvh w-full max-w-sm flex-col overflow-y-auto border-l border-line bg-slate">
            <div className="flex h-16 items-center justify-between px-5">
              <span className="text-sm uppercase tracking-[0.18em] text-mist">Menu</span>
              <button
                ref={closeButtonRef}
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-paper"
                onClick={() => {
                  setOpen(false);
                  openButtonRef.current?.focus();
                }}
              >
                <X className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>
            <nav className="flex-1 px-5 pb-8" aria-label="Mobile">
              {primaryNavigation.map((item) => (
                <div key={item.href} className="border-b border-line/70 py-3">
                  <Link
                    href={item.href}
                    className="block py-2 text-lg text-paper"
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <div className="mb-2 ml-3 flex flex-col gap-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="py-2 text-sm text-mist"
                          onClick={closeMenus}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <Link
                href={primaryCta.href}
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center bg-gold px-4 text-sm text-navy"
                onClick={closeMenus}
              >
                {primaryCta.label}
              </Link>
            </nav>
          </div>
        </div>
      ) : null}
    </>
  );
}

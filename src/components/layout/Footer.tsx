import { Suspense } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FooterYear } from "@/components/layout/FooterYear";
import { footerNavigation } from "@/config/navigation";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-navy">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo variant="light" href="/" />
          <p className="mt-5 max-w-sm text-sm leading-6 text-mist">
            {site.description}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">
            Services
          </p>
          <ul className="mt-4 space-y-3">
            {footerNavigation.services.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-mist hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">
            Company
          </p>
          <ul className="mt-4 space-y-3">
            {footerNavigation.company.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-mist hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
            {footerNavigation.insights.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-mist hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold">Legal</p>
          <ul className="mt-4 space-y-3">
            {footerNavigation.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-mist hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-5 text-mist/80">
            Search indexing is disabled until launch readiness is approved.
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            ©{" "}
            <Suspense fallback={2026}>
              <FooterYear />
            </Suspense>{" "}
            {site.name}. All rights reserved.
          </p>
          <p>Independent consultancy. Nationwide service capabilities.</p>
        </div>
      </div>
    </footer>
  );
}

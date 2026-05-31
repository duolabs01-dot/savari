import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { navItems, siteConfig } from "@/lib/site";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <Logo />
          <nav className="site-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link className="nav-cta" href="/book">
            Free session <ArrowRight size={16} />
          </Link>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="footer-brand">
            <Logo />
            <p>{siteConfig.tagline}</p>
          </div>
          <div className="footer-links">
            <Link href="/services">Services</Link>
            <Link href="/process">Process</Link>
            <Link href="/book">Book free audit</Link>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>AI and automation consulting for South African SMEs.</span>
          <span>Built for speed, trust, and calmer operations.</span>
        </div>
      </footer>
    </>
  );
}

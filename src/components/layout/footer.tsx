import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="folio-footer no-print">
      <div className="folio-footer-inner">
        <div>
          <Link className="folio-wordmark" href="/#home">{siteConfig.name}<span aria-hidden="true">.</span></Link>
          <p>Ankola, Karnataka</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href={`mailto:${siteConfig.email}`}>Email</a>
          <a href={siteConfig.links.linkedin}>LinkedIn</a>
          <a href={siteConfig.links.github}>GitHub</a>
          <Link href="/blog">Notes</Link>
        </nav>
      </div>
    </footer>
  );
}

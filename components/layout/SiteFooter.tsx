import Link from "next/link";
import { KelcisLockup } from "@/components/brand/KelcisLockup";
import { company, services } from "@/content/site";
import { footerTagline } from "@/content/home";

type FooterLink = { label: string; href: string };
type FooterColumn = { heading: string; links: readonly FooterLink[] };

/** Official LinkedIn "in" mark. Inherits link colour via currentColor. */
function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

const footerColumns: readonly FooterColumn[] = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Experience", href: "/experience" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    heading: "Services",
    links: services.map((s) => ({
      label: s.title,
      href: `/services/${s.slug}`,
    })),
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms of use", href: "/legal/terms" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-24">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <KelcisLockup />
            <p className="mt-6 max-w-sm font-serif text-xl font-light leading-snug text-cream/90">
              {footerTagline}
            </p>
            <a
              href={`mailto:${company.email}`}
              className="mt-6 inline-block font-serif text-lg font-light transition-colors hover:text-sand"
            >
              {company.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {footerColumns.map((column) => (
              <div key={column.heading}>
                <p className="eyebrow mb-6 text-sand">{column.heading}</p>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-serif text-lg font-light transition-colors hover:text-sand"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-cream/10 pt-8 sm:flex-row sm:items-center">
          <p className="eyebrow text-sand">
            © {new Date().getFullYear()} {company.legalName} ·{" "}
            {company.registration}
          </p>
          <a
            href="https://www.linkedin.com/company/146594637"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kelcis on LinkedIn"
            className="inline-flex transition-colors hover:text-sand"
          >
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}

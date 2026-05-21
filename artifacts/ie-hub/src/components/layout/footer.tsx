import { Link } from "wouter";
import { Mail, MapPin, Globe } from "lucide-react";

const FOOTER_LINKS = {
  Platform: [
    { href: "/about",     label: "About IE Hub" },
    { href: "/elearning", label: "E-Learning Platform" },
    { href: "/resources", label: "Resource Library" },
    { href: "/training",  label: "Training Programs" },
    { href: "/news",      label: "News & Events" },
  ],
  Community: [
    { href: "/members",       label: "Members Forum" },
    { href: "/donate",        label: "Donate / Support Us" },
    { href: "/contact",       label: "Contact Us" },
    { href: "/accessibility", label: "Accessibility Statement" },
  ],
  Partners: [
    { href: "/about#lm-international", label: "LM International" },
    { href: "/about#steering",         label: "Steering Committee" },
    { href: "/about#offices",          label: "Country Offices" },
    { href: "https://humanity-inclusion.org", label: "Humanity & Inclusion" },
    { href: "https://ncpwd.go.ke",     label: "NCPWD Kenya" },
  ],
};

const COUNTRIES = [
  { code: "🇰🇪", name: "Kenya" },
  { code: "🇺🇬", name: "Uganda" },
  { code: "🇹🇿", name: "Tanzania" },
  { code: "🇪🇹", name: "Ethiopia" },
  { code: "🇷🇼", name: "Rwanda" },
  { code: "🇨🇩", name: "DRC" },
  { code: "🇸🇩", name: "Sudan" },
  { code: "🇸🇸", name: "S. Sudan" },
  { code: "🇹🇩", name: "Chad" },
  { code: "🇳🇪", name: "Niger" },
  { code: "🇸🇴", name: "Somalia" },
];

export function Footer() {
  return (
    <footer style={{ background: "#0f1a2e", color: "rgba(255,255,255,0.72)" }}>
      <div className="container mx-auto px-4 pt-14 pb-8">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div
                className="w-11 h-11 rounded-lg flex flex-col items-center justify-center gap-0.5 shrink-0"
                style={{ background: "#e85d04" }}
              >
                <span className="text-white font-black text-sm leading-none">IE</span>
                <span className="text-white font-bold text-[9px] leading-none tracking-wide">HUB</span>
              </div>
              <div>
                <p
                  className="font-bold text-lg leading-tight text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  IE Hub Africa
                </p>
                <p className="text-[11px] opacity-50 tracking-wide">Inclusive Education Hub</p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.58)" }}>
              A continental digital platform for disability-inclusive education, hosted by{" "}
              <span className="text-white font-medium">LM International's Regional Hub Africa</span>{" "}
              in Nairobi, Kenya.
            </p>

            <div className="space-y-2 text-[13px]" style={{ color: "rgba(255,255,255,0.52)" }}>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Nairobi, Kenya</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <a href="mailto:info@iehub.africa" className="hover:text-white transition-colors">
                  info@iehub.africa
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span>Active in 11 African Countries</span>
              </div>
            </div>

            {/* Country tags */}
            <div className="flex flex-wrap gap-1.5 mt-5">
              {COUNTRIES.map((c) => (
                <span
                  key={c.name}
                  className="text-[11.5px] px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.55)" }}
                >
                  {c.code} {c.name}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3
                className="text-[11.5px] font-bold uppercase tracking-widest mb-4"
                style={{ color: "#f48c3a" }}
              >
                {section}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[13.5px] transition-colors hover:text-white"
                        style={{ color: "rgba(255,255,255,0.6)" }}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-[13.5px] transition-colors hover:text-white"
                        style={{ color: "rgba(255,255,255,0.6)" }}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              {/* Social icons in Partners column */}
              {section === "Partners" && (
                <div className="mt-6">
                  <h3
                    className="text-[11.5px] font-bold uppercase tracking-widest mb-3"
                    style={{ color: "#f48c3a" }}
                  >
                    Follow Us
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    {["Facebook", "Twitter", "LinkedIn", "YouTube"].map((s) => (
                      <a
                        key={s}
                        href="#"
                        className="text-[12px] px-2.5 py-1 rounded-md transition-colors hover:text-white"
                        style={{
                          background: "rgba(255,255,255,0.08)",
                          color: "rgba(255,255,255,0.6)",
                        }}
                      >
                        {s}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="border-t pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[12.5px]"
          style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.38)" }}
        >
          <p>
            © {new Date().getFullYear()} IE Hub Africa / LM International. All rights reserved.
          </p>
          <p className="flex items-center gap-2 flex-wrap">
            <span>WCAG 2.2 AA Compliant</span>
            <span aria-hidden="true">·</span>
            <span>Launching June 16, 2026</span>
            <span aria-hidden="true">·</span>
            <Link href="/accessibility" className="hover:text-white transition-colors">
              Accessibility Statement
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

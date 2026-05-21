import { CheckCircle, Monitor, Keyboard, Eye, Volume2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const WCAG_PRINCIPLES = [
  {
    icon: Eye,
    title: "Perceivable",
    items: [
      "All non-text content has descriptive alt text",
      "Captions and transcripts for all video and audio",
      "Content can be presented in multiple ways without losing meaning",
      "Color contrast minimum 4.5:1 for normal text, 3:1 for large text",
    ],
  },
  {
    icon: Keyboard,
    title: "Operable",
    items: [
      "Full keyboard navigation — no mouse required",
      "Visible focus indicators on all interactive elements",
      "Skip to main content link at the top of every page",
      "Touch targets minimum 44x44 pixels",
      "No time limits on interactions",
    ],
  },
  {
    icon: Monitor,
    title: "Understandable",
    items: [
      "Language of page declared using lang attribute",
      "RTL support for Arabic content via dir attribute",
      "Fully labelled form fields with clear error messages",
      "Consistent navigation across all pages",
    ],
  },
  {
    icon: Volume2,
    title: "Robust",
    items: [
      "Compatible with NVDA and JAWS on Windows",
      "Compatible with VoiceOver on Mac and iOS",
      "Compatible with TalkBack on Android",
      "ARIA roles used where native HTML is insufficient",
      "Semantic HTML landmarks throughout",
    ],
  },
];

const TOOLBAR_FEATURES = [
  "Text size adjustment (80% — 150%)",
  "High contrast mode",
  "Dyslexia-friendly font (OpenDyslexic)",
  "Increased line spacing",
  "Language toggle",
];

export default function Accessibility() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <header className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-secondary">Accessibility Statement</h1>
          <Badge className="bg-green-100 text-green-800 border-green-200">WCAG 2.2 AA</Badge>
        </div>
        <p className="text-muted-foreground text-lg leading-relaxed">
          LM International and the IE Hub are committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply the relevant accessibility standards.
        </p>
        <p className="text-sm text-muted-foreground mt-4">
          <strong>Last reviewed:</strong> {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </header>

      {/* Conformance status */}
      <section className="bg-green-50 border border-green-200 rounded-xl p-6 mb-10" aria-labelledby="conformance-heading">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 id="conformance-heading" className="font-semibold text-green-900 mb-2">Conformance Status</h2>
            <p className="text-sm text-green-800">
              This website conforms to the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA. We are actively working towards Level AAA conformance in key areas, including enhanced contrast ratios and sign language interpretation for multimedia content.
            </p>
          </div>
        </div>
      </section>

      {/* WCAG Principles */}
      <section aria-labelledby="wcag-heading" className="mb-10">
        <h2 id="wcag-heading" className="text-2xl font-serif font-bold text-secondary mb-6">Accessibility Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WCAG_PRINCIPLES.map(({ icon: Icon, title, items }) => (
            <div key={title} className="bg-card border rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-secondary">{title}</h3>
              </div>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Accessibility Toolbar */}
      <section className="mb-10 bg-muted/30 border rounded-xl p-6" aria-labelledby="toolbar-heading">
        <h2 id="toolbar-heading" className="text-xl font-semibold text-secondary mb-3">Accessibility Toolbar</h2>
        <p className="text-sm text-muted-foreground mb-4">
          The floating accessibility button (bottom right of every page) provides immediate visual customization options:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {TOOLBAR_FEATURES.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </section>

      {/* Testing */}
      <section className="mb-10" aria-labelledby="testing-heading">
        <h2 id="testing-heading" className="text-xl font-semibold text-secondary mb-3">Testing Approach</h2>
        <p className="text-sm text-muted-foreground mb-4">We use a three-layer testing approach:</p>
        <div className="space-y-3">
          {[
            { label: "Automated Testing", desc: "Axe DevTools and Lighthouse run in our CI/CD pipeline on every deployment." },
            { label: "Expert Manual Audit", desc: "Regular keyboard-only navigation, screen reader interaction, and assistive technology testing by accessibility specialists." },
            { label: "User Testing with Persons with Disabilities", desc: "Testing with blind and low-vision users, deaf and hard of hearing users, motor users, and cognitive and neurodivergent users." },
          ].map(({ label, desc }) => (
            <div key={label} className="flex gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-secondary">{label}</p>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feedback */}
      <section className="bg-primary/5 border border-primary/20 rounded-xl p-6" aria-labelledby="feedback-heading">
        <h2 id="feedback-heading" className="text-xl font-semibold text-secondary mb-3">Feedback & Contact</h2>
        <p className="text-sm text-muted-foreground mb-3">
          We welcome feedback on the accessibility of this website. If you experience accessibility barriers, please contact us:
        </p>
        <p className="text-sm">
          <strong>Email:</strong>{" "}
          <a href="mailto:accessibility@iehub.africa" className="text-primary hover:underline focus:outline-none focus:underline">
            accessibility@iehub.africa
          </a>
        </p>
        <p className="text-sm mt-1 text-muted-foreground">
          We aim to respond to accessibility feedback within 2 business days.
        </p>
      </section>
    </div>
  );
}

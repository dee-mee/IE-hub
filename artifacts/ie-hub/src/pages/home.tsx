import { Link } from "wouter";
import {
  ArrowRight, Users, BookOpen, Globe, GraduationCap,
  FileText, Calendar, Download, Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetFeaturedContent, useGetPlatformStats } from "@workspace/api-client-react";

/* ── Stat card shown in the hero ────────────────────────────────────── */
function HeroStat({
  value, label, emoji,
}: {
  value: number | string;
  label: string;
  emoji: string;
}) {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
      role="figure"
      aria-label={`${value} ${label}`}
    >
      <span className="text-2xl block mb-2" aria-hidden="true">{emoji}</span>
      <div
        className="text-3xl font-bold text-white leading-none mb-1"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {typeof value === "number" ? value.toLocaleString() : value}
      </div>
      <div className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.6)" }}>{label}</div>
    </div>
  );
}

/* ── Quick-link pill ─────────────────────────────────────────────────── */
function QuickLink({ href, emoji, label }: { href: string; emoji: string; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 px-5 py-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors border-b-2 border-transparent hover:border-white"
      style={{ color: "rgba(255,255,255,0.85)" }}
    >
      <span aria-hidden="true">{emoji}</span> {label}
    </Link>
  );
}

/* ── Resource card (featured) ───────────────────────────────────────── */
function ResourceCard({
  category, title, description, language, downloadCount, thumbnailUrl, id,
}: {
  category: string; title: string; description: string;
  language: string; downloadCount: number; thumbnailUrl?: string; id: string | number;
}) {
  return (
    <article
      className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-all hover:-translate-y-0.5 flex flex-col"
      style={{ borderColor: "#e9ecef" }}
      data-testid={`card-resource-${id}`}
    >
      {thumbnailUrl ? (
        <img src={thumbnailUrl} alt="" className="w-full h-40 object-cover" aria-hidden="true" />
      ) : (
        <div
          className="w-full h-40 flex items-center justify-center text-4xl"
          style={{ background: "#1a2a4a" }}
          aria-hidden="true"
        >
          📚
        </div>
      )}
      <div className="p-5 flex flex-col flex-1">
        <Badge variant="secondary" className="mb-3 w-fit text-[11.5px]">{category}</Badge>
        <h3 className="font-bold text-[15px] mb-2 flex-1 leading-snug" style={{ color: "#1a2a4a" }}>
          {title}
        </h3>
        <p className="text-[13.5px] mb-4 line-clamp-2" style={{ color: "#6c757d" }}>{description}</p>
        <div className="flex items-center justify-between text-[12.5px]" style={{ color: "#adb5bd" }}>
          <span>{language}</span>
          <span className="flex items-center gap-1">
            <Download className="w-3 h-3" aria-hidden="true" />
            <span aria-label={`${downloadCount} downloads`}>{downloadCount.toLocaleString()}</span>
          </span>
        </div>
      </div>
    </article>
  );
}

/* ── News card ───────────────────────────────────────────────────────── */
function NewsCard({
  title, summary, publishedAt, id,
}: {
  title: string; summary: string; publishedAt: string; id: string | number;
}) {
  return (
    <article
      className="bg-white rounded-xl border p-5 hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
      style={{ borderColor: "#e9ecef" }}
      data-testid={`card-news-${id}`}
    >
      <div className="text-[11.5px] font-bold uppercase tracking-wide mb-2" style={{ color: "#adb5bd" }}>
        <FileText className="w-3 h-3 inline mr-1" aria-hidden="true" />
        {new Date(publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
      </div>
      <h3 className="font-bold text-[15px] mb-2 line-clamp-2 leading-snug" style={{ color: "#1a2a4a" }}>{title}</h3>
      <p className="text-[13.5px] line-clamp-3" style={{ color: "#6c757d" }}>{summary}</p>
    </article>
  );
}

/* ── Event card ──────────────────────────────────────────────────────── */
function EventCard({
  title, summary, location, eventDate, id,
}: {
  title: string; summary: string; location?: string; eventDate?: string; id: string | number;
}) {
  const date = eventDate ? new Date(eventDate) : null;
  return (
    <article
      className="bg-white rounded-r-xl border flex gap-4 p-5 hover:shadow-md transition-all hover:translate-x-1 cursor-pointer"
      style={{ borderColor: "#e9ecef", borderLeft: "4px solid #e85d04" }}
      data-testid={`card-event-${id}`}
    >
      {date && (
        <div
          className="shrink-0 w-14 rounded-lg flex flex-col items-center justify-center py-2.5 px-2 text-white"
          style={{ background: "#0f1a2e" }}
          aria-hidden="true"
        >
          <span className="text-[10.5px] font-bold uppercase tracking-wider" style={{ color: "#f48c3a" }}>
            {date.toLocaleDateString("en-GB", { month: "short" })}
          </span>
          <span className="text-2xl font-black leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>
            {date.getDate()}
          </span>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-[14.5px] mb-1 line-clamp-2 leading-snug" style={{ color: "#1a2a4a" }}>{title}</h3>
        <p className="text-[13px] line-clamp-2 mb-1" style={{ color: "#6c757d" }}>{summary}</p>
        {location && (
          <p className="text-[12px] font-semibold" style={{ color: "#0d7377" }}>
            📍 {location}
          </p>
        )}
      </div>
    </article>
  );
}

/* ════════════════════════════════════════════════════════════════════ */
export default function Home() {
  const { data: featured, isLoading: featuredLoading } = useGetFeaturedContent();
  const { data: stats, isLoading: statsLoading } = useGetPlatformStats();

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section
        className="relative text-white overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f1a2e 0%, #1a2a4a 60%, #2d4270 100%)",
          padding: "70px 0 80px",
        }}
        aria-labelledby="hero-heading"
      >
        {/* Decorative blobs */}
        <div
          className="absolute top-0 right-0 w-[420px] h-[420px] rounded-full pointer-events-none"
          style={{ background: "rgba(232,93,4,0.14)", transform: "translate(30%,-30%)" }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-1/4 w-[280px] h-[280px] rounded-full pointer-events-none"
          style={{ background: "rgba(13,115,119,0.18)", transform: "translateY(40%)" }}
          aria-hidden="true"
        />

        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Left */}
            <div>
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-semibold mb-5"
                style={{
                  background: "rgba(232,93,4,0.2)",
                  border: "1px solid rgba(232,93,4,0.4)",
                  color: "#f9c68a",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#f48c3a]" aria-hidden="true" />
                Launching June 16, 2026 — Day of the African Child
              </div>

              <h1
                id="hero-heading"
                className="text-4xl md:text-5xl font-black leading-[1.12] mb-5"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Advancing{" "}
                <em className="not-italic" style={{ color: "#f48c3a" }}>
                  Inclusive Education
                </em>{" "}
                Across Africa
              </h1>

              <p className="text-lg mb-8 max-w-[480px] leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>
                A continental digital platform connecting educators, policymakers, OPDs and learners
                to advance disability-inclusive education across Africa's 11 countries.
              </p>

              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="text-white font-semibold"
                  style={{ background: "#e85d04" }}
                >
                  <Link href="/resources">
                    Explore Resources <ArrowRight className="ml-1.5 w-4 h-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="bg-white font-semibold hover:bg-white/90"
                  style={{ color: "#1a2a4a" }}
                >
                  <Link href="/members">Join the Community</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="font-semibold hover:bg-white/10"
                  style={{ borderColor: "rgba(255,255,255,0.35)", color: "#fff" }}
                >
                  <Link href="/elearning">
                    <Play className="mr-1.5 w-4 h-4" aria-hidden="true" /> E-Learning
                  </Link>
                </Button>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4" aria-label="Platform statistics" role="list">
              {statsLoading ? (
                [...Array(4)].map((_, i) => <Skeleton key={i} className="h-28 rounded-xl opacity-20" />)
              ) : stats ? (
                <>
                  <HeroStat value={stats.totalResources}       label="Resources"         emoji="📚" />
                  <HeroStat value={stats.totalMembers}         label="Members"           emoji="👥" />
                  <HeroStat value={stats.countriesReached}     label="Countries"         emoji="🌍" />
                  <HeroStat value={stats.totalTrainingPrograms} label="Training Programs" emoji="🎓" />
                </>
              ) : (
                <>
                  <HeroStat value="250+"  label="Resources"         emoji="📚" />
                  <HeroStat value="1,400" label="Members"           emoji="👥" />
                  <HeroStat value={11}    label="Countries"         emoji="🌍" />
                  <HeroStat value="40+"   label="Courses"           emoji="🎓" />
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Quick-links bar ───────────────────────────────────────────── */}
      <nav
        className="overflow-x-auto flex"
        style={{ background: "#e85d04" }}
        aria-label="Quick links"
      >
        <div className="flex min-w-max mx-auto">
          <QuickLink href="/elearning"  emoji="🎓" label="E-Learning Courses" />
          <QuickLink href="/resources"  emoji="📁" label="Resource Library" />
          <QuickLink href="/training"   emoji="🛠️" label="Training Programs" />
          <QuickLink href="/members"    emoji="🤝" label="Members Forum" />
          <QuickLink href="/news"       emoji="📰" label="News & Events" />
          <QuickLink href="/about"      emoji="ℹ️" label="About IE Hub" />
        </div>
      </nav>

      {/* ── Stats strip ──────────────────────────────────────────────── */}
      <div style={{ background: "#0f1a2e", padding: "50px 0" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { emoji: "📖", num: "250+", label: "Digital Resources" },
              { emoji: "🌍", num: "11",   label: "African Countries" },
              { emoji: "🎓", num: "40+",  label: "Online Courses" },
              { emoji: "🏛️", num: "13",   label: "Steering Organizations" },
            ].map(({ emoji, num, label }) => (
              <div key={label}>
                <span className="text-3xl block mb-2" aria-hidden="true">{emoji}</span>
                <div
                  className="text-4xl font-black text-white leading-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {num}
                </div>
                <div className="text-[13px] mt-2 font-medium" style={{ color: "rgba(255,255,255,0.55)" }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── E-Learning highlight ─────────────────────────────────────── */}
      <section className="py-16" aria-labelledby="elearning-highlight-heading">
        <div className="container mx-auto px-4">
          <div
            className="rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0"
            style={{ background: "linear-gradient(135deg, #0d7377 0%, #1a2a4a 100%)" }}
          >
            <div className="p-10 lg:p-14 text-white">
              <div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-bold mb-5"
                style={{ background: "rgba(255,255,255,0.15)", color: "#a7e9e5" }}
              >
                ✨ New Platform Feature
              </div>
              <h2
                id="elearning-highlight-heading"
                className="text-3xl font-black leading-tight mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Learn at Your Own Pace
              </h2>
              <p className="text-lg mb-7 leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>
                Access 40+ professionally designed courses on inclusive education, disability rights, and
                teaching strategies — all free for members.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <Button
                  asChild
                  size="lg"
                  className="text-white font-semibold"
                  style={{ background: "#e85d04" }}
                >
                  <Link href="/elearning">Browse All Courses →</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="bg-white font-semibold hover:bg-white/90"
                  style={{ color: "#1a2a4a" }}
                >
                  <Link href="/members">Enroll as Member</Link>
                </Button>
              </div>
              <div className="flex gap-8">
                {[["40+", "Courses"], ["5", "Languages"], ["Free", "For Members"]].map(([num, lbl]) => (
                  <div key={lbl}>
                    <div className="text-2xl font-black text-white" style={{ fontFamily: "'Playfair Display', serif" }}>{num}</div>
                    <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.55)" }}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Course progress preview */}
            <div className="p-10 lg:p-14 flex items-center">
              <div
                className="w-full rounded-xl p-6"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                <div className="flex items-center gap-3 mb-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.15)" }}>
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center text-xl shrink-0"
                    style={{ background: "#e85d04" }}
                    aria-hidden="true"
                  >
                    🎓
                  </div>
                  <div>
                    <p className="text-[13.5px] font-bold text-white">Currently Learning</p>
                    <p className="text-[12px]" style={{ color: "rgba(255,255,255,0.55)" }}>Inclusive Teaching Methods</p>
                  </div>
                </div>
                <div className="flex justify-between text-[12.5px] mb-1.5" style={{ color: "rgba(255,255,255,0.6)" }}>
                  <span>Module 3 of 8</span><span>62%</span>
                </div>
                <div className="h-1.5 rounded-full mb-5" style={{ background: "rgba(255,255,255,0.2)" }}>
                  <div className="h-full rounded-full" style={{ width: "62%", background: "#f48c3a" }} />
                </div>
                {[
                  { done: true,  active: false, label: "Module 1: Foundations of IE" },
                  { done: true,  active: false, label: "Module 2: UDL Principles" },
                  { done: false, active: true,  label: "Module 3: Assistive Tech" },
                  { done: false, active: false, label: "Module 4: Assessment" },
                ].map(({ done, active, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 mb-2 text-[13px]"
                    style={{
                      background: active
                        ? "rgba(255,255,255,0.15)"
                        : done
                        ? "rgba(255,255,255,0.08)"
                        : "rgba(255,255,255,0.04)",
                      border: active ? "1px solid rgba(255,255,255,0.2)" : "1px solid transparent",
                      color: active ? "#fff" : done ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.35)",
                      fontWeight: active ? 700 : 400,
                    }}
                  >
                    <span aria-hidden="true">{done ? "✅" : active ? "▶️" : "🔒"}</span>
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Resources ───────────────────────────────────────── */}
      <section
        className="py-16"
        style={{ background: "#f8f9fa" }}
        aria-labelledby="featured-resources-heading"
      >
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <span
                className="block w-12 h-1 rounded-full mb-3.5"
                style={{ background: "#e85d04" }}
                aria-hidden="true"
              />
              <h2
                id="featured-resources-heading"
                className="text-3xl font-bold mb-1.5"
                style={{ fontFamily: "'Playfair Display', serif", color: "#1a2a4a" }}
              >
                Featured Resources
              </h2>
              <p style={{ color: "#6c757d" }}>Curated materials for inclusive education practitioners across Africa</p>
            </div>
            <Button asChild variant="outline" style={{ borderColor: "#1a2a4a", color: "#1a2a4a" }}>
              <Link href="/resources">View All Resources <ArrowRight className="ml-1 w-4 h-4" /></Link>
            </Button>
          </div>

          {featuredLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(featured?.featuredResources ?? []).map((r) => (
                <ResourceCard key={r.id} {...r} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── News & Events ─────────────────────────────────────────────── */}
      <section className="py-16" aria-labelledby="news-events-heading">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-14">
            {/* News */}
            <div>
              <span className="block w-12 h-1 rounded-full mb-3.5" style={{ background: "#e85d04" }} aria-hidden="true" />
              <div className="flex items-end justify-between flex-wrap gap-3 mb-7">
                <div>
                  <h2
                    id="news-events-heading"
                    className="text-2xl font-bold"
                    style={{ fontFamily: "'Playfair Display', serif", color: "#1a2a4a" }}
                  >
                    Latest News
                  </h2>
                  <p className="text-sm mt-1" style={{ color: "#6c757d" }}>Updates from the IE Hub network</p>
                </div>
                <Button asChild variant="outline" size="sm" style={{ borderColor: "#1a2a4a", color: "#1a2a4a" }}>
                  <Link href="/news">View all <ArrowRight className="ml-1 w-3.5 h-3.5" /></Link>
                </Button>
              </div>

              {featuredLoading ? (
                <div className="flex flex-col gap-4">
                  {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {(featured?.latestNews ?? []).map((item) => (
                    <NewsCard key={item.id} {...item} />
                  ))}
                </div>
              )}
            </div>

            {/* Events */}
            <div>
              <span className="block w-12 h-1 rounded-full mb-3.5" style={{ background: "#e85d04" }} aria-hidden="true" />
              <div className="flex items-end justify-between flex-wrap gap-3 mb-7">
                <div>
                  <h2
                    className="text-2xl font-bold"
                    style={{ fontFamily: "'Playfair Display', serif", color: "#1a2a4a" }}
                  >
                    Upcoming Events
                  </h2>
                  <p className="text-sm mt-1" style={{ color: "#6c757d" }}>Workshops, conferences and webinars</p>
                </div>
                <Button asChild variant="outline" size="sm" style={{ borderColor: "#1a2a4a", color: "#1a2a4a" }}>
                  <Link href="/news?type=event">View all <ArrowRight className="ml-1 w-3.5 h-3.5" /></Link>
                </Button>
              </div>

              {featuredLoading ? (
                <div className="flex flex-col gap-3">
                  {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {(featured?.upcomingEvents ?? []).map((event) => (
                    <EventCard key={event.id} {...event} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Steering Committee / Partners ─────────────────────────────── */}
      <section className="py-16" style={{ background: "#f8f9fa" }} aria-labelledby="partners-heading">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
            <div>
              <span className="block w-12 h-1 rounded-full mb-3.5" style={{ background: "#e85d04" }} aria-hidden="true" />
              <h2
                id="partners-heading"
                className="text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif", color: "#1a2a4a" }}
              >
                Steering Committee
              </h2>
              <p className="text-sm mt-1" style={{ color: "#6c757d" }}>13 organizations guiding IE Hub's strategic direction</p>
            </div>
            <Button asChild variant="outline" style={{ borderColor: "#1a2a4a", color: "#1a2a4a" }}>
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
          <div className="flex flex-wrap gap-2.5" role="list">
            {[
              "Ministry of Education","FIDA","Help a Child (HaC)","ADRA",
              "Humanity & Inclusion","Lutheran World Federation (LWF)",
              "Kenya Society for Deaf Children (KSDC)","Sense International",
              "United Disabled Persons of Kenya (UDPK)","FPFK","IAS Denmark","DORCAS","NCPWD",
            ].map((org) => (
              <span
                key={org}
                role="listitem"
                className="px-3.5 py-1.5 rounded-lg text-[13px] font-medium border cursor-default transition-colors hover:border-[#1a2a4a]"
                style={{ borderColor: "#dee2e6", color: "#495057", background: "#fff" }}
              >
                {org}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section
        className="py-20 text-center text-white"
        style={{ background: "#e85d04" }}
        aria-labelledby="cta-heading"
      >
        <div className="container mx-auto px-4">
          <h2
            id="cta-heading"
            className="text-3xl md:text-4xl font-black mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Join the Community of Practice
          </h2>
          <p className="text-lg mb-8 max-w-xl mx-auto leading-relaxed" style={{ color: "rgba(255,255,255,0.88)" }}>
            Connect with educators, policymakers and disability organizations across Africa working
            together to advance inclusive education for every child.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white font-semibold hover:bg-white/90"
              style={{ color: "#1a2a4a" }}
            >
              <Link href="/members">Register as a Member</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="font-semibold hover:bg-white/10"
              style={{ borderColor: "rgba(255,255,255,0.5)", color: "#fff" }}
            >
              <Link href="/donate">Support Our Mission</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

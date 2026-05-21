import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Globe, Mail, MapPin, LogIn, LogOut, Shield, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NAV_LINKS = [
  { href: "/",          label: "Home" },
  { href: "/about",     label: "About" },
  { href: "/elearning", label: "E-Learning" },
  { href: "/resources", label: "Resources" },
  { href: "/training",  label: "Training" },
  { href: "/news",      label: "News" },
  { href: "/members",   label: "Members" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lang, setLang] = useState("EN");
  const [location] = useLocation();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* ── Topbar ─────────────────────────────────────────── */}
      <div
        className="hidden md:block text-xs"
        style={{ background: "#0f1a2e", color: "rgba(255,255,255,0.7)" }}
      >
        <div className="container mx-auto px-4 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 opacity-60" />
              Nairobi, Kenya — LM International Regional Hub Africa
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3 h-3 opacity-60" />
              info@iehub.africa
            </span>
          </div>
          <div className="flex items-center gap-4" style={{ color: "#aac4e8" }}>
            <a href="https://facebook.com"  target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Facebook</a>
            <a href="https://twitter.com"   target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Twitter</a>
            <a href="https://linkedin.com"  target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="https://youtube.com"   target="_blank" rel="noreferrer" className="hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </div>

      {/* ── Main nav ───────────────────────────────────────── */}
      <div
        className="w-full bg-white"
        style={{ borderBottom: "3px solid #e85d04", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}
      >
        <div className="container mx-auto px-4 h-[68px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div
              className="w-11 h-11 rounded-lg flex flex-col items-center justify-center gap-0.5"
              style={{ background: "#e85d04" }}
            >
              <span className="text-white font-black text-sm leading-none">IE</span>
              <span className="text-white font-bold text-[9px] leading-none tracking-wide">HUB</span>
            </div>
            <div className="hidden sm:block">
              <p
                className="font-bold text-lg leading-tight"
                style={{ fontFamily: "'Playfair Display', serif", color: "#1a2a4a" }}
              >
                IE Hub Africa
              </p>
              <p className="text-[11px] text-gray-500 tracking-wide font-normal">
                Inclusive Education Hub
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active = location === link.href || (link.href !== "/" && location.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-3 py-2 text-[13.5px] font-medium rounded-md transition-colors"
                  style={{
                    color: active ? "#e85d04" : "#495057",
                    background: active ? "#fef3ea" : "transparent",
                  }}
                >
                  {link.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                      style={{ background: "#e85d04" }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Language selector */}
            <div className="hidden sm:flex items-center gap-1.5 border rounded-md px-2 py-1 text-sm text-gray-600">
              <Globe className="w-3.5 h-3.5 text-gray-400" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-transparent border-none outline-none cursor-pointer text-[12px]"
                aria-label="Select language"
              >
                <option value="EN">English</option>
                <option value="FR">Français</option>
                <option value="SW">Kiswahili</option>
                <option value="AR">العربية</option>
                <option value="PT">Português</option>
              </select>
            </div>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hidden sm:inline-flex text-xs border-[#1a2a4a] text-[#1a2a4a] hover:bg-[#1a2a4a] hover:text-white">
                    <User className="w-4 h-4 mr-2" />
                    {user.fullName}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  {user.role === 'admin' && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/admin" className="cursor-pointer">
                          <Shield className="w-4 h-4 mr-2" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex text-xs border-[#1a2a4a] text-[#1a2a4a] hover:bg-[#1a2a4a] hover:text-white">
                <Link href="/login">
                  <LogIn className="w-4 h-4 mr-2" />
                  Login
                </Link>
              </Button>
            )}

            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex text-xs border-[#1a2a4a] text-[#1a2a4a] hover:bg-[#1a2a4a] hover:text-white">
              <Link href="/contact">Contact</Link>
            </Button>

            <Button
              asChild
              size="sm"
              className="text-xs text-white"
              style={{ background: "#e85d04" }}
            >
              <Link href="/donate">Donate</Link>
            </Button>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t bg-white px-4 py-4">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-2.5 px-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-[#e85d04] transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t mt-2 pt-3 flex flex-col gap-2">
                {user ? (
                  <>
                    <div className="px-3 py-2 text-sm text-gray-500">
                      Signed in as {user.fullName}
                    </div>
                    <Link
                      href="/profile"
                      className="py-2 px-3 text-base font-medium text-gray-600"
                      onClick={() => setMobileOpen(false)}
                    >
                      Profile
                    </Link>
                    {user.role === 'admin' && (
                      <Link
                        href="/admin"
                        className="py-2 px-3 text-base font-medium text-gray-600"
                        onClick={() => setMobileOpen(false)}
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setMobileOpen(false);
                      }}
                      className="py-2 px-3 text-base font-medium text-gray-600 text-left"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    className="py-2 px-3 text-base font-medium text-gray-600"
                    onClick={() => setMobileOpen(false)}
                  >
                    Login
                  </Link>
                )}
                <Link
                  href="/contact"
                  className="py-2 px-3 text-base font-medium text-gray-600"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact
                </Link>
                <Link
                  href="/donate"
                  className="py-2.5 px-3 rounded-md text-base font-bold text-white text-center"
                  style={{ background: "#e85d04" }}
                  onClick={() => setMobileOpen(false)}
                >
                  Donate
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
